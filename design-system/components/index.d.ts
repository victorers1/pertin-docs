import type * as React from 'react';

/** Força um estado visual — só para documentação/previews. Em produção, os estados vêm da interação. */
export type InteractionState = 'hover' | 'pressed' | 'focus' | 'disabled';
export type IconName =
  'home' | 'search' | 'user' | 'users' | 'bell' | 'sliders' | 'grid' | 'plus' | 'minus' | 'check' | 'x' | 'plus-circle' | 'minus-circle' | 'chevron-left' | 'chevron-right' | 'chevron-up' | 'chevron-down' | 'arrow-left' | 'arrow-right' | 'menu' | 'more-vertical' | 'more-horizontal' | 'heart' | 'star' | 'trash' | 'edit' | 'mail' | 'chat' | 'info' | 'alert-triangle' | 'check-circle' | 'x-circle' | 'clock' | 'calendar' | 'lock' | 'eye' | 'share' | 'filter' | 'map-pin' | 'smartphone' | 'swap' | 'chart' | 'cart' | 'cart-plus' | 'basket' | 'bag' | 'store' | 'tag' | 'percent' | 'ticket' | 'receipt' | 'barcode' | 'scan' | 'qr-code' | 'credit-card' | 'cash' | 'wallet' | 'package' | 'truck' | 'gift' | 'apple' | 'bottle' | 'scale';
/** Nome de ícone ou um nó React. */
export type IconSlot = IconName | React.ReactNode;

export interface IconProps { name: IconName; /** outline = disponível (padrão), filled = ativo/selecionado. */ variant?: 'outline' | 'filled'; size?: number; label?: string; className?: string }
export declare function Icon(props: IconProps): React.ReactElement;

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'accent' | 'secondary' | 'soft' | 'ghost' | 'danger' | 'link' | 'inverse';
  size?: 'sm' | 'md' | 'lg';
  leadingIcon?: IconSlot; trailingIcon?: IconSlot;
  loading?: boolean; block?: boolean; state?: InteractionState;
}
export declare function Button(props: ButtonProps): React.ReactElement;

export interface IconButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  icon: IconSlot; /** Obrigatório: vira aria-label / contentDescription. */ label: string;
  variant?: 'standard' | 'filled' | 'tonal' | 'outlined' | 'inverse'; size?: 'sm' | 'md'; selected?: boolean; /** selected já usa filled. */ iconVariant?: 'outline' | 'filled'; state?: InteractionState;
}
export declare function IconButton(props: IconButtonProps): React.ReactElement;

export interface FabProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  label: string; icon?: IconSlot; extended?: boolean; variant?: 'primary' | 'tonal' | 'surface'; size?: 'sm' | 'md'; state?: InteractionState;
}
export declare function Fab(props: FabProps): React.ReactElement;

export interface TextFieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  /** mostra a marcação “Opcional” ao lado do label */ optional?: boolean;
  label?: string; helper?: string; /** true ou a mensagem de erro. */ error?: boolean | string;
  leadingIcon?: IconSlot; trailingIcon?: IconSlot; multiline?: boolean; counter?: string; state?: InteractionState;
}
export declare function TextField(props: TextFieldProps): React.ReactElement;

export interface CheckboxProps {
  label?: string; description?: string; checked?: boolean; defaultChecked?: boolean; indeterminate?: boolean;
  error?: boolean; disabled?: boolean; name?: string; value?: string; state?: InteractionState;
  onChange?: (checked: boolean, event: React.ChangeEvent<HTMLInputElement>) => void;
}
export declare function Checkbox(props: CheckboxProps): React.ReactElement;

export interface RadioProps {
  name?: string; value?: string; label?: string; description?: string; checked?: boolean; defaultChecked?: boolean;
  disabled?: boolean; state?: InteractionState; onChange?: React.ChangeEventHandler<HTMLInputElement>;
}
export declare function Radio(props: RadioProps): React.ReactElement;

export interface RadioGroupProps {
  label?: string; name?: string; options: { value: string; label: string; description?: string; disabled?: boolean }[];
  value?: string; defaultValue?: string; disabled?: boolean; onChange?: (value: string) => void;
}
export declare function RadioGroup(props: RadioGroupProps): React.ReactElement;

export interface SwitchProps {
  label?: string; description?: string; 'aria-label'?: string; checked?: boolean; defaultChecked?: boolean;
  /** false esconde o check no thumb. */ icon?: boolean; disabled?: boolean; state?: InteractionState;
  onChange?: (checked: boolean, event: React.MouseEvent<HTMLButtonElement>) => void;
}
export declare function Switch(props: SwitchProps): React.ReactElement;

export interface ChipProps {
  variant?: 'assist' | 'filter' | 'input'; children?: React.ReactNode; leadingIcon?: IconSlot;
  selected?: boolean; defaultSelected?: boolean; disabled?: boolean; state?: InteractionState;
  /** Mostra o check no filtro selecionado. Use false nos chips de valor (ex.: R$ 20 / 50 / 100). Padrão: true. */
  check?: boolean;
  onChange?: (selected: boolean) => void; onClick?: React.MouseEventHandler; onRemove?: React.MouseEventHandler;
}
export declare function Chip(props: ChipProps): React.ReactElement;

export interface BadgeProps { tone?: 'neutral' | 'primary' | 'success' | 'warning' | 'danger'; variant?: 'soft' | 'solid'; dot?: boolean; children?: React.ReactNode }
export declare function Badge(props: BadgeProps): React.ReactElement;

export interface AvatarProps { name?: string; src?: string; size?: 'sm' | 'md' | 'lg'; status?: 'online' | 'away' | 'busy' | 'offline' }
export declare function Avatar(props: AvatarProps): React.ReactElement;

export interface CardProps {
  variant?: 'outlined' | 'elevated' | 'filled'; interactive?: boolean; onClick?: React.MouseEventHandler;
  media?: React.ReactNode; overline?: string; title?: React.ReactNode; subtitle?: React.ReactNode;
  actions?: React.ReactNode; children?: React.ReactNode; state?: InteractionState;
}
export declare function Card(props: CardProps): React.ReactElement;

export interface ListItemProps {
  headline: React.ReactNode; supporting?: React.ReactNode;
  /** Nome de ícone (vira círculo 40dp) ou nó (Avatar, imagem). */ leading?: IconSlot;
  /** Nome de ícone, texto de meta ou nó (Switch, Checkbox, Badge). */ trailing?: IconSlot | string;
  interactive?: boolean; onClick?: React.MouseEventHandler; divider?: boolean; disabled?: boolean; state?: InteractionState;
}
export declare function ListItem(props: ListItemProps): React.ReactElement;

export interface ProgressProps { variant?: 'linear' | 'circular'; /** 0–100; omita para indeterminado. */ value?: number; size?: number; label?: string }
export declare function Progress(props: ProgressProps): React.ReactElement;

export interface TopAppBarProps {
  title: React.ReactNode; variant?: 'small' | 'center' | 'large'; elevated?: boolean;
  navigationIcon?: IconSlot; navigationLabel?: string; onNavigation?: () => void;
  actions?: { icon: IconSlot; label: string; onClick?: () => void }[];
}
export declare function TopAppBar(props: TopAppBarProps): React.ReactElement;

export interface NavigationBarProps {
  items: { icon: IconSlot; label: string; /** número ou true (ponto) */ badge?: number | string | boolean; /** destino em destaque (ex.: escanear) — botão lima elevado, não vira ativo */ prominent?: boolean; onClick?: () => void }[];
  value?: number; defaultValue?: number; onChange?: (index: number) => void; label?: string;
  /** só ícones; o label vira aria-label */ hideLabels?: boolean;
}
export declare function NavigationBar(props: NavigationBarProps): React.ReactElement;

export interface TabsProps {
  items: (string | { label: string; icon?: IconSlot; count?: number })[];
  value?: number; defaultValue?: number; onChange?: (index: number) => void; scrollable?: boolean;
}
export declare function Tabs(props: TabsProps): React.ReactElement;

export interface AlertProps { tone?: 'info' | 'success' | 'warning' | 'danger'; title?: string; icon?: IconSlot; action?: React.ReactNode; onClose?: () => void; children?: React.ReactNode }
export declare function Alert(props: AlertProps): React.ReactElement;

export interface SnackbarProps { message: React.ReactNode; action?: string; onAction?: () => void; onClose?: () => void }
export declare function Snackbar(props: SnackbarProps): React.ReactElement;

export interface DialogProps {
  open?: boolean; onClose?: () => void; title?: string; icon?: IconSlot; tone?: 'default' | 'danger';
  actions?: React.ReactNode; children?: React.ReactNode; /** Renderiza dentro do pai (absolute) em vez de tela cheia. */ inline?: boolean;
}
export declare function Dialog(props: DialogProps): React.ReactElement | null;

export interface BottomSheetProps {
  open?: boolean; onClose?: () => void; title?: string; children?: React.ReactNode; inline?: boolean;
  /** Ícone em círculo de 64px acima do título (glifo de 32px). */
  icon?: IconSlot; iconTone?: 'primary' | 'warning' | 'danger' | 'neutral';
  /** Botões empilhados: principal (primary ou danger) e, se houver, secundário com variant="secondary". Todos size="lg" e block. */
  actions?: React.ReactNode;
}
export declare function BottomSheet(props: BottomSheetProps): React.ReactElement | null;

/* ===== Padrões das telas do app ===== */
export interface PinInputProps { value: string; length?: number; error?: boolean; disabled?: boolean; label?: string; className?: string }
export declare function PinInput(props: PinInputProps): React.ReactElement;

export interface NumericKeypadProps { onKey?: (digit: string) => void; onDelete?: () => void; disabled?: boolean; label?: string; className?: string }
export declare function NumericKeypad(props: NumericKeypadProps): React.ReactElement;

export interface OptionCardProps extends React.ButtonHTMLAttributes<HTMLButtonElement> { title: React.ReactNode; description?: React.ReactNode; selected?: boolean; icon?: IconSlot }
export declare function OptionCard(props: OptionCardProps): React.ReactElement;

export interface EmptyStateProps { icon?: IconSlot | React.ReactNode; tone?: 'primary' | 'neutral' | 'warning' | 'danger'; size?: 'lg' | 'sm'; title?: string; actions?: React.ReactNode; children?: React.ReactNode; className?: string }
export declare function EmptyState(props: EmptyStateProps): React.ReactElement;

export interface HeroSheetProps { image?: string; imageAlt?: string; imagePosition?: string; mediaHeight?: number; overlap?: number; overlay?: React.ReactNode; children?: React.ReactNode; className?: string; style?: React.CSSProperties }
export declare function HeroSheet(props: HeroSheetProps): React.ReactElement;

export interface SectionHeaderProps { title: string; actionLabel?: string; onAction?: () => void; as?: 'h2' | 'h3'; id?: string; className?: string }
export declare function SectionHeader(props: SectionHeaderProps): React.ReactElement;

export interface ScanFrameProps { state?: 'searching' | 'reading'; size?: number; label?: string; children?: React.ReactNode; className?: string }
export declare function ScanFrame(props: ScanFrameProps): React.ReactElement;

declare global {
  interface Window {
    Pertin: {
      Icon: typeof Icon & { names: IconName[]; categories: Record<IconName, 'Geral' | 'Compras'> }; Button: typeof Button; IconButton: typeof IconButton; Fab: typeof Fab;
      TextField: typeof TextField; Checkbox: typeof Checkbox; Radio: typeof Radio; RadioGroup: typeof RadioGroup; Switch: typeof Switch; Chip: typeof Chip;
      Badge: typeof Badge; Avatar: typeof Avatar; Card: typeof Card; ListItem: typeof ListItem; Progress: typeof Progress;
      TopAppBar: typeof TopAppBar; NavigationBar: typeof NavigationBar; Tabs: typeof Tabs;
      Alert: typeof Alert; Snackbar: typeof Snackbar; Dialog: typeof Dialog; BottomSheet: typeof BottomSheet;
      PinInput: typeof PinInput; NumericKeypad: typeof NumericKeypad; OptionCard: typeof OptionCard; EmptyState: typeof EmptyState;
      HeroSheet: typeof HeroSheet; SectionHeader: typeof SectionHeader; ScanFrame: typeof ScanFrame;
    };
  }
}

/* ===== Padrões das telas do app (compra, carteira, perfil) ===== */
export interface QuantityStepperProps { value?: number; max?: number; onIncrease?: () => void; onDecrease?: () => void; onRemove?: () => void; disabled?: boolean; increaseLabel?: string; decreaseLabel?: string; removeLabel?: string; className?: string }
/** Com 1 unidade, o botão da esquerda vira lixeira e chama onRemove. */
export declare function QuantityStepper(props: QuantityStepperProps): React.ReactElement;

export interface CartItemProps { name: React.ReactNode; meta?: React.ReactNode; icon?: IconSlot; image?: string; imageAlt?: string; quantity?: number; max?: number; onIncrease?: () => void; onDecrease?: () => void; onRemove?: () => void; disabled?: boolean; className?: string }
export declare function CartItem(props: CartItemProps): React.ReactElement;

export interface AmountDisplayProps { value?: string; hint?: React.ReactNode; state?: 'empty' | 'filled' | 'below-min'; className?: string }
export declare function AmountDisplay(props: AmountDisplayProps): React.ReactElement;

export interface PaymentOptionProps extends React.ButtonHTMLAttributes<HTMLButtonElement> { title: React.ReactNode; description?: React.ReactNode; icon?: IconSlot; selected?: boolean }
export declare function PaymentOption(props: PaymentOptionProps): React.ReactElement;

export interface MenuItemProps extends React.ButtonHTMLAttributes<HTMLButtonElement> { title: React.ReactNode; description?: React.ReactNode; icon?: IconSlot; tone?: 'default' | 'danger'; chevron?: boolean; state?: InteractionState }
export declare function MenuItem(props: MenuItemProps): React.ReactElement;

export interface ProductCardProps { name: React.ReactNode; unit?: React.ReactNode; price: React.ReactNode; stock?: 'available' | 'low' | 'out'; stockText?: React.ReactNode; badge?: string; icon?: IconSlot; image?: string; imageAlt?: string; onClick?: React.MouseEventHandler; className?: string }
export declare function ProductCard(props: ProductCardProps): React.ReactElement;

export interface BalanceCardProps { label?: string; value: React.ReactNode; note?: React.ReactNode; action?: React.ReactNode; className?: string }
export declare function BalanceCard(props: BalanceCardProps): React.ReactElement;

export interface ProfileCardProps { name: string; email?: string; unit?: string; status?: 'active' | 'pending'; statusText?: string; className?: string }
export declare function ProfileCard(props: ProfileCardProps): React.ReactElement;

export interface TransactionRowProps { kind?: 'app' | 'totem' | 'topup' | 'debit'; icon?: IconSlot; title: React.ReactNode; meta?: React.ReactNode; value: React.ReactNode; chevron?: boolean; onClick?: React.MouseEventHandler; className?: string }
export declare function TransactionRow(props: TransactionRowProps): React.ReactElement;

export interface NotificationItemProps { title: React.ReactNode; time?: string; icon?: IconSlot; unread?: boolean; children?: React.ReactNode; onClick?: React.MouseEventHandler; className?: string }
/** A prévia (children) corta em 2 linhas. */
export declare function NotificationItem(props: NotificationItemProps): React.ReactElement;

export interface AccordionProps { question: React.ReactNode; children?: React.ReactNode; open?: boolean; defaultOpen?: boolean; onChange?: (open: boolean) => void; id?: string; className?: string }
export declare function Accordion(props: AccordionProps): React.ReactElement;
