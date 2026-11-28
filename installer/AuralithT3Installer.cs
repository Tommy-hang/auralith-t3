/*
 * 灵曜 · Auralith for T3 Code — Zero-Dependency Windows GUI Installer
 * Copyright (C) 2026 Tommy-hang (https://github.com/Tommy-hang/auralith-t3)
 * All Rights Reserved.
 *
 * Sole official publisher: Tommy-hang. 100% Free for personal non-commercial use.
 * Commercial resale and unauthorized third-party redistribution are strictly prohibited.
 * Licensed under Auralith Source-Available Non-Commercial License v1.0 (see LICENSE).
 */

using System;
using System.Collections.Generic;
using System.Diagnostics;
using System.Drawing;
using System.Drawing.Drawing2D;
using System.IO;
using System.IO.Compression;
using System.Reflection;
using System.Runtime.InteropServices;
using System.Windows.Forms;

namespace AuralithT3Installer
{
    internal sealed class ThemeItem
    {
        public string Id { get; set; }
        public string Title { get; set; }
        public string Subtitle { get; set; }
        public bool DefaultChecked { get; set; }
    }

    internal static class NativeMethods
    {
        [DllImport("user32.dll")]
        internal static extern bool SetProcessDPIAware();
    }

    internal sealed class InstallerForm : Form
    {
        private const string ResourceName = "themes-payload.zip";
        private const string RepoUrl = "https://github.com/Tommy-hang/auralith-t3";
        private const string WebRepoUrl = "https://github.com/Tommy-hang/auralith-web";

        private static readonly Color BgWindow = Color.FromArgb(14, 14, 17);
        private static readonly Color BgCard = Color.FromArgb(20, 20, 24);
        private static readonly Color BgInput = Color.FromArgb(24, 24, 29);
        private static readonly Color BorderSubtle = Color.FromArgb(46, 46, 56);
        private static readonly Color TextPrimary = Color.FromArgb(236, 237, 242);
        private static readonly Color TextMuted = Color.FromArgb(152, 156, 170);
        private static readonly Color AccentCobalt = Color.FromArgb(91, 155, 255);
        private static readonly Color AccentCobaltHover = Color.FromArgb(114, 170, 255);
        private static readonly Color DangerRed = Color.FromArgb(224, 92, 92);
        private static readonly Color SuccessGreen = Color.FromArgb(74, 222, 128);

        private readonly ThemeItem[] _themes = new[]
        {
            new ThemeItem
            {
                Id = "auralith-companions",
                Title = "灵曜 · Auralith + Companions  ★ 旗舰推荐",
                Subtitle = "深空灵曜 / 白昼冷晶 · 360° 流光边框 + 64 帧像素伙伴（偶鲸鲸/小克/哈吉米/星星龙）",
                DefaultChecked = true
            },
            new ThemeItem
            {
                Id = "auralith",
                Title = "灵曜 · Auralith（纯净旗舰版）",
                Subtitle = "Auralith Dark #0E0E11 / Crystal Light #F4F7FB · 灵曜钴蓝强调色",
                DefaultChecked = true
            },
            new ThemeItem
            {
                Id = "auralith-warm",
                Title = "灵曜 · Auralith Warm（暖炭玄岩 / 暖白画册）",
                Subtitle = "Warm Basalt #141413 / Alabaster Paper #F6F4EE · 陶土暖橙",
                DefaultChecked = true
            },
            new ThemeItem
            {
                Id = "auralith-iris",
                Title = "灵曜 · Auralith Iris（鸢尾紫晶）",
                Subtitle = "深空灵曜底色 · 鸢尾紫晶光学高亮",
                DefaultChecked = true
            },
            new ThemeItem
            {
                Id = "auralith-amber",
                Title = "灵曜 · Auralith Amber（琥珀流金）",
                Subtitle = "深空灵曜底色 · 琥珀暖金光学高亮",
                DefaultChecked = true
            },
            new ThemeItem
            {
                Id = "auralith-mono",
                Title = "灵曜 · Auralith Mono（纯银钛单色）",
                Subtitle = "极致克制的纯银钛灰度单色工业风",
                DefaultChecked = true
            }
        };

        private readonly List<CheckBox> _themeChecks = new List<CheckBox>();
        private CheckBox _chkWallpapers;
        private TextBox _txtTargetDir;
        private TextBox _txtLog;
        private Button _btnInstall;
        private Button _btnUninstall;
        private Button _btnOpenDir;
        private Label _lblStatusBadge;

        public InstallerForm(string initialDir)
        {
            Text = "灵曜 · Auralith for T3 Code — 官方安装器 v1.0.0";
            StartPosition = FormStartPosition.CenterScreen;
            FormBorderStyle = FormBorderStyle.FixedDialog;
            MaximizeBox = false;
            ClientSize = new Size(650, 680);
            BackColor = BgWindow;
            ForeColor = TextPrimary;
            Font = new Font("Microsoft YaHei UI", 9.2f, FontStyle.Regular);
            DoubleBuffered = true;

            BuildUi(initialDir);
            RefreshInstalledStatus();
        }

        private void BuildUi(string initialDir)
        {
            // Top 4px Auralith optical accent bar
            var topBar = new Panel
            {
                Dock = DockStyle.Top,
                Height = 4
            };
            topBar.Paint += (s, e) =>
            {
                using (var brush = new LinearGradientBrush(
                    topBar.ClientRectangle,
                    Color.FromArgb(92, 198, 252),
                    Color.FromArgb(251, 188, 4),
                    LinearGradientMode.Horizontal))
                {
                    var blend = new ColorBlend(5)
                    {
                        Colors = new[]
                        {
                            Color.FromArgb(92, 198, 252),
                            Color.FromArgb(66, 133, 244),
                            Color.FromArgb(165, 138, 248),
                            Color.FromArgb(244, 114, 182),
                            Color.FromArgb(251, 188, 4)
                        },
                        Positions = new[] { 0f, 0.25f, 0.52f, 0.76f, 1f }
                    };
                    brush.InterpolationColors = blend;
                    e.Graphics.FillRectangle(brush, topBar.ClientRectangle);
                }
            };
            Controls.Add(topBar);

            // Header
            var lblTitle = new Label
            {
                Text = "灵曜 · Auralith for T3 Code",
                Font = new Font("Microsoft YaHei UI", 15.5f, FontStyle.Bold),
                ForeColor = TextPrimary,
                Location = new Point(24, 16),
                AutoSize = true
            };
            Controls.Add(lblTitle);

            _lblStatusBadge = new Label
            {
                Text = "检测中...",
                Font = new Font("Microsoft YaHei UI", 8.5f, FontStyle.Regular),
                ForeColor = AccentCobalt,
                BackColor = Color.FromArgb(26, 36, 54),
                TextAlign = ContentAlignment.MiddleCenter,
                Location = new Point(470, 22),
                Size = new Size(156, 26)
            };
            Controls.Add(_lblStatusBadge);

            var lblDesc = new Label
            {
                Text = "原生光学主题套件（6 套深浅双模式 · 61 项色彩角色 · 零 JS 注入 · 永久免费严禁倒卖）",
                ForeColor = TextMuted,
                Location = new Point(26, 52),
                Size = new Size(600, 20)
            };
            Controls.Add(lblDesc);

            // Target directory card
            var dirCard = CreateCard(24, 82, 602, 76);
            var lblDir = new Label
            {
                Text = "T3 Code 主题目录 (userdata\\themes)：",
                ForeColor = TextMuted,
                Location = new Point(14, 10),
                AutoSize = true
            };
            dirCard.Controls.Add(lblDir);

            _txtTargetDir = new TextBox
            {
                Text = initialDir,
                Location = new Point(14, 34),
                Size = new Size(480, 28),
                BackColor = BgInput,
                ForeColor = TextPrimary,
                BorderStyle = BorderStyle.FixedSingle,
                Font = new Font("Consolas", 9.2f)
            };
            _txtTargetDir.TextChanged += (s, e) => RefreshInstalledStatus();
            dirCard.Controls.Add(_txtTargetDir);

            var btnBrowse = CreateSecondaryButton("浏览...", 504, 32, 84, 28);
            btnBrowse.Click += (s, e) =>
            {
                using (var dlg = new FolderBrowserDialog())
                {
                    dlg.Description = "选择 T3 Code 主题目录（默认 %USERPROFILE%\\.t3\\userdata\\themes）";
                    dlg.SelectedPath = Directory.Exists(_txtTargetDir.Text) ? _txtTargetDir.Text : Environment.GetFolderPath(Environment.SpecialFolder.UserProfile);
                    if (dlg.ShowDialog(this) == DialogResult.OK)
                    {
                        _txtTargetDir.Text = dlg.SelectedPath;
                    }
                }
            };
            dirCard.Controls.Add(btnBrowse);
            Controls.Add(dirCard);

            // Theme list card
            var listCard = CreateCard(24, 168, 602, 294);
            var lblListHeader = new Label
            {
                Text = "选择要安装的灵曜主题版本：",
                ForeColor = TextPrimary,
                Font = new Font("Microsoft YaHei UI", 9.2f, FontStyle.Bold),
                Location = new Point(14, 10),
                AutoSize = true
            };
            listCard.Controls.Add(lblListHeader);

            var lnkSelectAll = new LinkLabel
            {
                Text = "全选",
                LinkColor = AccentCobalt,
                ActiveLinkColor = AccentCobaltHover,
                Location = new Point(512, 11),
                AutoSize = true
            };
            lnkSelectAll.LinkClicked += (s, e) => { foreach (var c in _themeChecks) c.Checked = true; };
            listCard.Controls.Add(lnkSelectAll);

            var lnkSelectNone = new LinkLabel
            {
                Text = "全不选",
                LinkColor = TextMuted,
                ActiveLinkColor = TextPrimary,
                Location = new Point(548, 11),
                AutoSize = true
            };
            lnkSelectNone.LinkClicked += (s, e) => { foreach (var c in _themeChecks) c.Checked = false; };
            listCard.Controls.Add(lnkSelectNone);

            int y = 36;
            foreach (var item in _themes)
            {
                var chk = new CheckBox
                {
                    Text = item.Title,
                    Checked = item.DefaultChecked,
                    Tag = item.Id,
                    ForeColor = TextPrimary,
                    Font = new Font("Microsoft YaHei UI", 9.0f, FontStyle.Bold),
                    Location = new Point(16, y),
                    Size = new Size(570, 20),
                    AutoEllipsis = true
                };
                listCard.Controls.Add(chk);
                _themeChecks.Add(chk);

                var sub = new Label
                {
                    Text = item.Subtitle,
                    ForeColor = TextMuted,
                    Font = new Font("Microsoft YaHei UI", 8.2f, FontStyle.Regular),
                    Location = new Point(36, y + 19),
                    Size = new Size(550, 17)
                };
                listCard.Controls.Add(sub);
                y += 38;
            }

            _chkWallpapers = new CheckBox
            {
                Text = "同时安装配套 1920×1080 字符矩阵光学壁纸 (.png) — 强烈推荐",
                Checked = true,
                ForeColor = Color.FromArgb(148, 210, 255),
                Font = new Font("Microsoft YaHei UI", 8.8f, FontStyle.Regular),
                Location = new Point(16, 266),
                Size = new Size(570, 22)
            };
            listCard.Controls.Add(_chkWallpapers);
            Controls.Add(listCard);

            // Action Buttons
            _btnInstall = new Button
            {
                Text = "安装 / 更新所选主题",
                Location = new Point(24, 474),
                Size = new Size(256, 40),
                BackColor = AccentCobalt,
                ForeColor = Color.White,
                FlatStyle = FlatStyle.Flat,
                Font = new Font("Microsoft YaHei UI", 9.8f, FontStyle.Bold),
                Cursor = Cursors.Hand
            };
            _btnInstall.FlatAppearance.BorderSize = 0;
            _btnInstall.FlatAppearance.MouseOverBackColor = AccentCobaltHover;
            _btnInstall.Click += OnInstallClick;
            Controls.Add(_btnInstall);

            _btnUninstall = new Button
            {
                Text = "卸载全部灵曜主题",
                Location = new Point(292, 474),
                Size = new Size(168, 40),
                BackColor = Color.FromArgb(42, 24, 28),
                ForeColor = DangerRed,
                FlatStyle = FlatStyle.Flat,
                Font = new Font("Microsoft YaHei UI", 9.2f, FontStyle.Regular),
                Cursor = Cursors.Hand
            };
            _btnUninstall.FlatAppearance.BorderColor = Color.FromArgb(90, 42, 46);
            _btnUninstall.FlatAppearance.BorderSize = 1;
            _btnUninstall.Click += OnUninstallClick;
            Controls.Add(_btnUninstall);

            _btnOpenDir = CreateSecondaryButton("打开主题目录", 472, 474, 154, 40);
            _btnOpenDir.Click += (s, e) =>
            {
                string dir = _txtTargetDir.Text.Trim();
                if (!Directory.Exists(dir)) Directory.CreateDirectory(dir);
                OpenUrl(dir);
            };
            Controls.Add(_btnOpenDir);

            // Log Box
            _txtLog = new TextBox
            {
                Multiline = true,
                ReadOnly = true,
                ScrollBars = ScrollBars.Vertical,
                Location = new Point(24, 524),
                Size = new Size(602, 102),
                BackColor = BgCard,
                ForeColor = TextMuted,
                BorderStyle = BorderStyle.FixedSingle,
                Font = new Font("Consolas", 8.8f),
                Text = "就绪。点击“安装 / 更新所选主题”即可写入 T3 Code 主题目录，安装后请在 T3 Code 设置 -> Appearance -> Theme 中切换。\r\n"
            };
            Controls.Add(_txtLog);

            // Footer with Tommy-hang copyright, sole official release & anti-resell notice
            var lblLicense = new Label
            {
                Text = "© 2026 Tommy-hang · 灵曜 Auralith 永久免费 · 唯一官方发布 · 严禁倒卖",
                ForeColor = TextMuted,
                Font = new Font("Microsoft YaHei UI", 8.2f),
                Location = new Point(24, 638),
                AutoSize = true
            };
            Controls.Add(lblLicense);

            var lnkRepo = new LinkLabel
            {
                Text = "唯一官方仓库",
                LinkColor = AccentCobalt,
                ActiveLinkColor = AccentCobaltHover,
                Font = new Font("Microsoft YaHei UI", 8.2f),
                Location = new Point(468, 638),
                AutoSize = true
            };
            lnkRepo.LinkClicked += (s, e) => OpenUrl(RepoUrl);
            Controls.Add(lnkRepo);

            var lnkWeb = new LinkLabel
            {
                Text = "灵曜网页插件版",
                LinkColor = AccentCobalt,
                ActiveLinkColor = AccentCobaltHover,
                Font = new Font("Microsoft YaHei UI", 8.2f),
                Location = new Point(548, 638),
                AutoSize = true
            };
            lnkWeb.LinkClicked += (s, e) => OpenUrl(WebRepoUrl);
            Controls.Add(lnkWeb);
        }

        private Panel CreateCard(int x, int y, int w, int h)
        {
            var panel = new Panel
            {
                Location = new Point(x, y),
                Size = new Size(w, h),
                BackColor = BgCard
            };
            panel.Paint += (s, e) =>
            {
                using (var pen = new Pen(BorderSubtle, 1))
                {
                    e.Graphics.DrawRectangle(pen, 0, 0, panel.Width - 1, panel.Height - 1);
                }
            };
            return panel;
        }

        private Button CreateSecondaryButton(string text, int x, int y, int w, int h)
        {
            var btn = new Button
            {
                Text = text,
                Location = new Point(x, y),
                Size = new Size(w, h),
                BackColor = BgCard,
                ForeColor = TextPrimary,
                FlatStyle = FlatStyle.Flat,
                Cursor = Cursors.Hand
            };
            btn.FlatAppearance.BorderColor = BorderSubtle;
            btn.FlatAppearance.BorderSize = 1;
            btn.FlatAppearance.MouseOverBackColor = Color.FromArgb(32, 33, 40);
            return btn;
        }

        private void RefreshInstalledStatus()
        {
            string dir = _txtTargetDir.Text.Trim();
            int count = 0;
            if (Directory.Exists(dir))
            {
                foreach (var item in _themes)
                {
                    if (File.Exists(Path.Combine(dir, item.Id + ".json"))) count++;
                }
            }
            if (count > 0)
            {
                _lblStatusBadge.Text = string.Format("已安装 {0}/{1} 套主题", count, _themes.Length);
                _lblStatusBadge.ForeColor = SuccessGreen;
                _lblStatusBadge.BackColor = Color.FromArgb(20, 44, 30);
            }
            else
            {
                _lblStatusBadge.Text = "尚未安装";
                _lblStatusBadge.ForeColor = AccentCobalt;
                _lblStatusBadge.BackColor = Color.FromArgb(26, 36, 54);
            }
        }

        private void AppendLog(string line)
        {
            _txtLog.AppendText(line + "\r\n");
        }

        private void OnInstallClick(object sender, EventArgs e)
        {
            var selected = new HashSet<string>(StringComparer.OrdinalIgnoreCase);
            foreach (var chk in _themeChecks)
            {
                if (chk.Checked) selected.Add((string)chk.Tag);
            }
            if (selected.Count == 0)
            {
                MessageBox.Show(this, "请至少勾选一套主题。", "提示", MessageBoxButtons.OK, MessageBoxIcon.Information);
                return;
            }

            string targetDir = _txtTargetDir.Text.Trim();
            try
            {
                int filesWritten = InstallFromEmbeddedResource(targetDir, selected, _chkWallpapers.Checked, AppendLog);
                RefreshInstalledStatus();
                AppendLog(string.Format("[DONE] 共写入 {0} 个文件到 {1}", filesWritten, targetDir));
                AppendLog("请在 T3 Code 打开 Settings -> Appearance -> Theme 选择“Auralith + Companions”。");
                MessageBox.Show(
                    this,
                    string.Format("安装成功！共写入 {0} 个主题文件。\n\n请在 T3 Code 的 Settings -> Appearance -> Theme 中选择 灵曜 Auralith 系列主题。", filesWritten),
                    "安装完成",
                    MessageBoxButtons.OK,
                    MessageBoxIcon.Information);
            }
            catch (Exception ex)
            {
                AppendLog("[ERROR] " + ex.Message);
                MessageBox.Show(this, "安装失败：\n" + ex.Message, "错误", MessageBoxButtons.OK, MessageBoxIcon.Error);
            }
        }

        private void OnUninstallClick(object sender, EventArgs e)
        {
            string targetDir = _txtTargetDir.Text.Trim();
            var confirm = MessageBox.Show(
                this,
                "确定要移除目标目录中所有的 灵曜 Auralith 主题文件（.json 与 .png）吗？\n其他非灵曜主题不会受影响。",
                "确认卸载",
                MessageBoxButtons.YesNo,
                MessageBoxIcon.Question);
            if (confirm != DialogResult.Yes) return;

            try
            {
                int removed = UninstallFromDirectory(targetDir, AppendLog);
                RefreshInstalledStatus();
                AppendLog(string.Format("[DONE] 已移除 {0} 个文件。", removed));
                MessageBox.Show(this, string.Format("卸载完成，共移除 {0} 个文件。", removed), "卸载完成", MessageBoxButtons.OK, MessageBoxIcon.Information);
            }
            catch (Exception ex)
            {
                AppendLog("[ERROR] " + ex.Message);
                MessageBox.Show(this, "卸载失败：\n" + ex.Message, "错误", MessageBoxButtons.OK, MessageBoxIcon.Error);
            }
        }

        internal static string GetDefaultThemesDir()
        {
            string envDir = Environment.GetEnvironmentVariable("T3_THEMES_DIR");
            if (!string.IsNullOrWhiteSpace(envDir)) return envDir.Trim();
            string home = Environment.GetFolderPath(Environment.SpecialFolder.UserProfile);
            return Path.Combine(home, ".t3", "userdata", "themes");
        }

        internal static int InstallFromEmbeddedResource(string targetDir, HashSet<string> selectedIds, bool includePng, Action<string> log)
        {
            if (string.IsNullOrWhiteSpace(targetDir)) throw new InvalidOperationException("目标目录不能为空。");
            Directory.CreateDirectory(targetDir);

            var asm = Assembly.GetExecutingAssembly();
            using (Stream resStream = asm.GetManifestResourceStream(ResourceName))
            {
                if (resStream == null)
                    throw new InvalidOperationException("安装包内部缺少嵌入式主题资源 (" + ResourceName + ")。");

                int count = 0;
                using (var archive = new ZipArchive(resStream, ZipArchiveMode.Read))
                {
                    foreach (var entry in archive.Entries)
                    {
                        if (string.IsNullOrEmpty(entry.Name)) continue;
                        string ext = Path.GetExtension(entry.Name).ToLowerInvariant();
                        if (ext != ".json" && ext != ".png") continue;
                        if (ext == ".png" && !includePng) continue;

                        string baseId = Path.GetFileNameWithoutExtension(entry.Name);
                        if (selectedIds != null && !selectedIds.Contains(baseId)) continue;

                        string destPath = Path.Combine(targetDir, entry.Name);
                        using (var src = entry.Open())
                        using (var dst = File.Create(destPath))
                        {
                            src.CopyTo(dst);
                        }
                        count++;
                        if (log != null) log("  + " + entry.Name);
                    }
                }
                return count;
            }
        }

        internal static int UninstallFromDirectory(string targetDir, Action<string> log)
        {
            if (!Directory.Exists(targetDir)) return 0;
            int count = 0;
            foreach (string pattern in new[] { "auralith*.json", "auralith*.png" })
            {
                foreach (string file in Directory.GetFiles(targetDir, pattern))
                {
                    File.Delete(file);
                    count++;
                    if (log != null) log("  - " + Path.GetFileName(file));
                }
            }
            return count;
        }

        private static void OpenUrl(string url)
        {
            try
            {
                Process.Start(new ProcessStartInfo(url) { UseShellExecute = true });
            }
            catch { }
        }
    }

    internal static class Program
    {
        [STAThread]
        private static int Main(string[] args)
        {
            bool silent = false;
            bool uninstall = false;
            string customDir = null;

            foreach (string arg in args)
            {
                if (arg.Equals("/silent", StringComparison.OrdinalIgnoreCase) || arg.Equals("--silent", StringComparison.OrdinalIgnoreCase))
                    silent = true;
                else if (arg.Equals("/uninstall", StringComparison.OrdinalIgnoreCase) || arg.Equals("--uninstall", StringComparison.OrdinalIgnoreCase))
                    uninstall = true;
                else if (arg.StartsWith("/dir=", StringComparison.OrdinalIgnoreCase))
                    customDir = arg.Substring(5).Trim('"');
                else if (arg.StartsWith("--dir=", StringComparison.OrdinalIgnoreCase))
                    customDir = arg.Substring(6).Trim('"');
            }

            string targetDir = string.IsNullOrWhiteSpace(customDir)
                ? InstallerForm.GetDefaultThemesDir()
                : customDir;

            if (silent)
            {
                try
                {
                    if (uninstall)
                    {
                        InstallerForm.UninstallFromDirectory(targetDir, null);
                    }
                    else
                    {
                        InstallerForm.InstallFromEmbeddedResource(targetDir, null, true, null);
                    }
                    return 0;
                }
                catch
                {
                    return 1;
                }
            }

            try { NativeMethods.SetProcessDPIAware(); } catch { }
            Application.EnableVisualStyles();
            Application.SetCompatibleTextRenderingDefault(false);
            Application.Run(new InstallerForm(targetDir));
            return 0;
        }
    }
}
