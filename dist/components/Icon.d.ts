import { type LucideIcon, type LucideProps } from 'lucide-react';
type Entry = [glyph: LucideIcon, label: string, category: string, keywords?: string];
declare const icons: Record<"ArrowUp" | "ArrowDown" | "ArrowLeft" | "ArrowRight" | "ArrowUpDown" | "ArrowUpRight" | "ChevronLeft" | "ChevronRight" | "ChevronUp" | "ChevronDown" | "ChevronsUpDown" | "GripVertical" | "Menu" | "PanelLeft" | "PanelRight" | "Expand" | "Minimize" | "House" | "LayoutGrid" | "List" | "Ellipsis" | "Plus" | "Minus" | "X" | "Check" | "Search" | "Filter" | "SlidersHorizontal" | "Settings" | "Pencil" | "Trash2" | "Copy" | "Clipboard" | "Save" | "Pin" | "Star" | "Heart" | "Share2" | "Link2" | "ExternalLink" | "Eye" | "EyeOff" | "RotateCcw" | "RefreshCw" | "LogIn" | "LogOut" | "Send" | "Info" | "AlertCircle" | "AlertTriangle" | "CheckCircle2" | "CircleX" | "CircleHelp" | "Bell" | "Clock" | "History" | "Calendar" | "Lock" | "LockOpen" | "KeyRound" | "ShieldCheck" | "LoaderCircle" | "Download" | "Upload" | "Cloud" | "CloudDownload" | "CloudUpload" | "HardDriveDownload" | "HardDrive" | "Server" | "Database" | "Folder" | "FolderOpen" | "FolderKanban" | "FolderGit2" | "File" | "FileText" | "FileArchive" | "FileCode" | "Package" | "Archive" | "Github" | "GitBranch" | "GitPullRequest" | "Code2" | "Terminal" | "Globe" | "Compass" | "Puzzle" | "Wrench" | "Swords" | "Gamepad2" | "Trophy" | "Layers" | "Boxes" | "Monitor" | "Smartphone" | "Tablet" | "Laptop" | "QrCode" | "User" | "Users" | "MessageSquare" | "Mail" | "AtSign" | "Phone" | "MapPin" | "Tag" | "Bookmark" | "BookOpen" | "Newspaper" | "Image" | "ImagePlus" | "Camera" | "Video" | "Music" | "Play" | "Pause" | "Volume2" | "VolumeX" | "Palette" | "Sun" | "Moon" | "MoonStar" | "Sparkles" | "Zap" | "Rocket", Entry>;
export type IconName = keyof typeof icons;
export interface IconInfo {
    name: IconName;
    label: string;
    category: string;
    keywords: string;
}
export declare const iconList: readonly IconInfo[];
export declare function isIconName(value: unknown): value is IconName;
export interface IconProps extends Omit<LucideProps, 'name' | 'children'> {
    /** 在 iconList 中查找可用名称。 */
    name: IconName;
    /** 独立传达含义时提供的无障碍名称。 */
    label?: string;
    /** 图标宽高，默认 24。 */
    size?: number | string;
    /** 线条粗细，默认 2。 */
    strokeWidth?: number | string;
    /** 默认跟随文字颜色。 */
    color?: string;
}
export declare function Icon({ name, label, ...props }: IconProps): import("react").JSX.Element | null;
export {};
