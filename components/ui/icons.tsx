/**
 * GOGO icon registry: the single source for every icon on the site.
 *
 * All glyphs come from Phosphor (https://phosphoricons.com). Import icons from
 * here, never from a library directly, so the whole site keeps one drawing style.
 *
 * Exports keep the names the components already use (Bot, Sparkles, ...) and map
 * each one to an art-directed Phosphor glyph and weight:
 *   - "duotone" for content icons (services, features, tiles, badges): outline plus
 *     a 20% tint of the same color, so tiles pick up their brand tone.
 *   - "bold" for interface chrome (arrows, chevrons, close, menu, checks) so it
 *     matches the weight of the bold labels it sits beside.
 *
 * Size is controlled with Tailwind h-/w- classes at each call site; the 24px
 * default only applies when no size class is given.
 */
import { forwardRef } from "react";
import type { Icon as PhosphorIcon, IconProps, IconWeight } from "@phosphor-icons/react";
import {
  ArrowCounterClockwiseIcon,
  ArrowDownRightIcon,
  ArrowLeftIcon,
  ArrowRightIcon,
  ArrowUpRightIcon,
  ArrowsClockwiseIcon,
  BatteryFullIcon,
  BellIcon,
  BrainIcon,
  BriefcaseIcon,
  BroadcastIcon,
  BuildingsIcon,
  CalculatorIcon,
  CalendarBlankIcon,
  CameraIcon,
  CaretDownIcon,
  CellSignalFullIcon,
  ChartLineUpIcon,
  ChatCircleIcon,
  ChatTextIcon,
  ChatsIcon,
  CheckCircleIcon,
  CheckIcon,
  ChecksIcon,
  ClockCounterClockwiseIcon,
  ClockIcon,
  CloudIcon,
  CodeIcon,
  ColumnsIcon,
  CompassIcon,
  CopyIcon,
  CpuIcon,
  CreditCardIcon,
  CubeIcon,
  CursorIcon,
  DatabaseIcon,
  DeviceMobileIcon,
  DotsSixVerticalIcon,
  EnvelopeSimpleIcon,
  EyeIcon,
  FactoryIcon,
  FileTextIcon,
  FileXlsIcon,
  FilmSlateIcon,
  FlowArrowIcon,
  ForkKnifeIcon,
  GitBranchIcon,
  GlobeHemisphereEastIcon,
  GlobeIcon,
  GlobeSimpleIcon,
  GraduationCapIcon,
  GridFourIcon,
  HammerIcon,
  HandshakeIcon,
  HardHatIcon,
  HeadsetIcon,
  HeartIcon,
  ImageIcon,
  LeafIcon,
  LightningIcon,
  ListIcon,
  LockSimpleIcon,
  MagnifyingGlassIcon,
  MapPinIcon,
  MegaphoneIcon,
  MinusIcon,
  MoonIcon,
  NavigationArrowIcon,
  PackageIcon,
  PaletteIcon,
  PhoneIcon,
  PlayIcon,
  PlugsIcon,
  PlusIcon,
  PulseIcon,
  PuzzlePieceIcon,
  ReceiptIcon,
  RocketLaunchIcon,
  SealCheckIcon,
  ShareNetworkIcon,
  ShieldCheckIcon,
  ShieldIcon,
  ShieldWarningIcon,
  ShoppingBagIcon,
  ShoppingCartIcon,
  SlidersHorizontalIcon,
  SlideshowIcon,
  SparkleIcon,
  SquaresFourIcon,
  StackIcon,
  StarFourIcon,
  StarIcon,
  StorefrontIcon,
  SunHorizonIcon,
  SunIcon,
  TrendUpIcon,
  TruckIcon,
  UserCheckIcon,
  UsersThreeIcon,
  WalletIcon,
  WarningCircleIcon,
  WarningIcon,
  WarningOctagonIcon,
  WaveformIcon,
  WifiHighIcon,
  WifiSlashIcon,
  WrenchIcon,
  XIcon,
} from "@phosphor-icons/react/ssr";

export type IconComponent = PhosphorIcon;

function preset(Glyph: PhosphorIcon, weight: IconWeight, name: string): PhosphorIcon {
  const Preset = forwardRef<SVGSVGElement, IconProps>(function Preset(props, ref) {
    return <Glyph ref={ref} size={24} weight={weight} aria-hidden="true" {...props} />;
  });
  Preset.displayName = name;
  return Preset as PhosphorIcon;
}

const content = (glyph: PhosphorIcon, name: string) => preset(glyph, "duotone", name);
const ui = (glyph: PhosphorIcon, name: string) => preset(glyph, "bold", name);

/* Interface chrome ------------------------------------------------------- */
export const ArrowDownRight = ui(ArrowDownRightIcon, "ArrowDownRight");
export const ArrowLeft = ui(ArrowLeftIcon, "ArrowLeft");
export const ArrowRight = ui(ArrowRightIcon, "ArrowRight");
export const ArrowUpRight = ui(ArrowUpRightIcon, "ArrowUpRight");
export const BatteryFull = ui(BatteryFullIcon, "BatteryFull");
export const Check = ui(CheckIcon, "Check");
export const CheckCheck = ui(ChecksIcon, "CheckCheck");
export const ChevronDown = ui(CaretDownIcon, "ChevronDown");
export const Copy = ui(CopyIcon, "Copy");
export const GripVertical = ui(DotsSixVerticalIcon, "GripVertical");
export const Menu = ui(ListIcon, "Menu");
export const Minus = ui(MinusIcon, "Minus");
export const Moon = ui(MoonIcon, "Moon");
export const Plus = ui(PlusIcon, "Plus");
export const RefreshCw = ui(ArrowsClockwiseIcon, "RefreshCw");
export const RotateCcw = ui(ArrowCounterClockwiseIcon, "RotateCcw");
export const Signal = ui(CellSignalFullIcon, "Signal");
export const Sun = ui(SunIcon, "Sun");
export const Wifi = ui(WifiHighIcon, "Wifi");
export const X = ui(XIcon, "X");

/* AI and automation ------------------------------------------------------ */
export const Bot = content(SparkleIcon, "Bot");
export const Brain = content(BrainIcon, "Brain");
export const Cpu = content(CpuIcon, "Cpu");
export const Sparkles = content(StarFourIcon, "Sparkles");
export const Workflow = content(FlowArrowIcon, "Workflow");
export const AudioLines = content(WaveformIcon, "AudioLines");
export const Network = content(ShareNetworkIcon, "Network");

/* Software and web ------------------------------------------------------- */
export const Blocks = content(PuzzlePieceIcon, "Blocks");
export const Cloud = content(CloudIcon, "Cloud");
export const Code2 = content(CodeIcon, "Code2");
export const CodeXml = content(CodeIcon, "CodeXml");
export const Columns2 = content(ColumnsIcon, "Columns2");
export const Database = content(DatabaseIcon, "Database");
export const GitBranch = content(GitBranchIcon, "GitBranch");
export const Layers = content(StackIcon, "Layers");
export const LayoutDashboard = content(SquaresFourIcon, "LayoutDashboard");
export const LayoutGrid = content(GridFourIcon, "LayoutGrid");
export const MousePointer2 = content(CursorIcon, "MousePointer2");
export const Smartphone = content(DeviceMobileIcon, "Smartphone");
export const Unplug = content(PlugsIcon, "Unplug");
export const Box = content(CubeIcon, "Box");
export const WifiOff = content(WifiSlashIcon, "WifiOff");

/* Marketing, brand and media -------------------------------------------- */
export const Camera = content(CameraIcon, "Camera");
export const Clapperboard = content(FilmSlateIcon, "Clapperboard");
export const Star = content(StarIcon, "Star");
export const GalleryHorizontal = content(SlideshowIcon, "GalleryHorizontal");
export const Image = content(ImageIcon, "Image");
export const Megaphone = content(MegaphoneIcon, "Megaphone");
export const Palette = content(PaletteIcon, "Palette");
export const Play = content(PlayIcon, "Play");
export const Radio = content(BroadcastIcon, "Radio");

/* Business, data and status --------------------------------------------- */
export const Activity = content(PulseIcon, "Activity");
export const AlertCircle = content(WarningCircleIcon, "AlertCircle");
export const AlertOctagon = content(WarningOctagonIcon, "AlertOctagon");
export const AlertTriangle = content(WarningIcon, "AlertTriangle");
export const BadgeCheck = content(SealCheckIcon, "BadgeCheck");
export const Bell = content(BellIcon, "Bell");
export const Calculator = content(CalculatorIcon, "Calculator");
export const Calendar = content(CalendarBlankIcon, "Calendar");
export const CheckCircle2 = content(CheckCircleIcon, "CheckCircle2");
export const Clock = content(ClockIcon, "Clock");
export const Clock3 = content(ClockIcon, "Clock3");
export const CreditCard = content(CreditCardIcon, "CreditCard");
export const Eye = content(EyeIcon, "Eye");
export const FileSpreadsheet = content(FileXlsIcon, "FileSpreadsheet");
export const FileText = content(FileTextIcon, "FileText");
export const History = content(ClockCounterClockwiseIcon, "History");
export const LineChart = content(ChartLineUpIcon, "LineChart");
export const Lock = content(LockSimpleIcon, "Lock");
export const Receipt = content(ReceiptIcon, "Receipt");
export const Search = content(MagnifyingGlassIcon, "Search");
export const Shield = content(ShieldIcon, "Shield");
export const ShieldAlert = content(ShieldWarningIcon, "ShieldAlert");
export const ShieldCheck = content(ShieldCheckIcon, "ShieldCheck");
export const SlidersHorizontal = content(SlidersHorizontalIcon, "SlidersHorizontal");
export const TrendingUp = content(TrendUpIcon, "TrendingUp");
export const Wallet = content(WalletIcon, "Wallet");
export const Zap = content(LightningIcon, "Zap");

/* Industries and places -------------------------------------------------- */
export const Briefcase = content(BriefcaseIcon, "Briefcase");
export const Building2 = content(BuildingsIcon, "Building2");
export const Compass = content(CompassIcon, "Compass");
export const Earth = content(GlobeHemisphereEastIcon, "Earth");
export const Factory = content(FactoryIcon, "Factory");
export const Globe = content(GlobeSimpleIcon, "Globe");
export const Globe2 = content(GlobeIcon, "Globe2");
export const GraduationCap = content(GraduationCapIcon, "GraduationCap");
export const Hammer = content(HammerIcon, "Hammer");
export const Handshake = content(HandshakeIcon, "Handshake");
export const HardHat = content(HardHatIcon, "HardHat");
export const Leaf = content(LeafIcon, "Leaf");
export const MapPin = content(MapPinIcon, "MapPin");
export const Navigation = content(NavigationArrowIcon, "Navigation");
export const PackageSearch = content(PackageIcon, "PackageSearch");
export const Rocket = content(RocketLaunchIcon, "Rocket");
export const ShoppingBag = content(ShoppingBagIcon, "ShoppingBag");
export const ShoppingCart = content(ShoppingCartIcon, "ShoppingCart");
export const Store = content(StorefrontIcon, "Store");
export const Sunrise = content(SunHorizonIcon, "Sunrise");
export const Truck = content(TruckIcon, "Truck");
export const UtensilsCrossed = content(ForkKnifeIcon, "UtensilsCrossed");
export const Wrench = content(WrenchIcon, "Wrench");

/* People and conversation ----------------------------------------------- */
export const Headphones = content(HeadsetIcon, "Headphones");
export const Heart = content(HeartIcon, "Heart");
export const Mail = content(EnvelopeSimpleIcon, "Mail");
export const MessageCircle = content(ChatCircleIcon, "MessageCircle");
export const MessageSquareText = content(ChatTextIcon, "MessageSquareText");
export const MessagesSquare = content(ChatsIcon, "MessagesSquare");
export const Phone = content(PhoneIcon, "Phone");
export const UserCheck = content(UserCheckIcon, "UserCheck");
export const Users = content(UsersThreeIcon, "Users");
