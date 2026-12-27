# Android (Jetpack Compose)

O design system Pertin traduzido para Compose + Material 3. Adapte estes exemplos à estrutura de tema existente no app, mantendo uma única implementação local. Unidades: `px` dos tokens = `dp`; tamanhos de texto = `sp`.

## 1. Color.kt — cores do brandbook

```kotlin
package app.ui.theme

import androidx.compose.ui.graphics.Color

val VerdePertin = Color(0xFF055023)
val VerdeLima = Color(0xFFB8D427)
val Bege = Color(0xFFF4F1E9)
val BegeClaro = Color(0xFFFBFAF6)
val BegeEscuro = Color(0xFFEAE5D6)
val BegeLinha = Color(0xFFE3DFD2)
val BegeBorda = Color(0xFFDAD5C6)
val BegeInput = Color(0xFFCFCABA)
val Grafite = Color(0xFF20251F)
val VerdeTexto = Color(0xFF4A574D)
val VerdeTextoSuave = Color(0xFF5A675D)
val CinzaVerde = Color(0xFF8A968C)
val VerdeClaro = Color(0xFFD9E4D2)
val VerdeSalvia = Color(0xFF8FB08F)
val Terracota = Color(0xFF9A3B2E)
val CinzaPorta = Color(0xFF8C918A)
```

## 2. PertinColors.kt — tokens semânticos (claro e escuro)

```kotlin
package app.ui.theme

import androidx.compose.runtime.Immutable
import androidx.compose.runtime.staticCompositionLocalOf
import androidx.compose.ui.graphics.Color

@Immutable
data class PertinColors(
    val bg: Color,
    val surface: Color,
    val surfaceRaised: Color,
    val surfaceHover: Color,
    val surfacePressed: Color,
    val border: Color,
    val borderStrong: Color,
    val text: Color,
    val textMuted: Color,
    val textSubtle: Color,
    val primary: Color,
    val primaryHover: Color,
    val primaryPressed: Color,
    val onPrimary: Color,
    val primarySoft: Color,
    val primarySoftHover: Color,
    val onPrimarySoft: Color,
    val primaryText: Color,
    val accent: Color,
    val accentHover: Color,
    val onAccent: Color,
    val success: Color,
    val successSoft: Color,
    val warning: Color,
    val warningSoft: Color,
    val danger: Color,
    val dangerHover: Color,
    val onDanger: Color,
    val dangerSoft: Color,
    val focusRing: Color,
    val focusRingSoft: Color,
    val inverseSurface: Color,
    val onInverse: Color,
    val inversePrimary: Color,
    val disabledBg: Color,
    val disabledText: Color,
    val switchTrack: Color,
    val track: Color,
    val scrim: Color
)

val LightPertinColors = PertinColors(
    bg = Bege,
    surface = BegeEscuro,
    surfaceRaised = BegeClaro,
    surfaceHover = BegeEscuro,
    surfacePressed = BegeLinha,
    border = BegeLinha,
    borderStrong = Color(0xFF808C82),
    text = Grafite,
    textMuted = VerdeTexto,
    textSubtle = VerdeTextoSuave,
    primary = VerdePertin,
    primaryHover = Color(0xFF04431D),
    primaryPressed = Color(0xFF03361A),
    onPrimary = Bege,
    primarySoft = BegeEscuro,
    primarySoftHover = BegeLinha,
    onPrimarySoft = VerdePertin,
    primaryText = VerdePertin,
    accent = VerdeLima,
    accentHover = Color(0xFFA9C41F),
    onAccent = VerdePertin,
    success = VerdePertin,
    successSoft = Color(0xFFE1ECDD),
    warning = Color(0xFF8A5A00),
    warningSoft = Color(0xFFF6E7C4),
    danger = Terracota,
    dangerHover = Color(0xFF823126),
    onDanger = Bege,
    dangerSoft = Color(0xFFF5E1DB),
    focusRing = VerdePertin,
    focusRingSoft = Color(0xFFC9DCC6),
    inverseSurface = Grafite,
    onInverse = Bege,
    inversePrimary = VerdeClaro,
    disabledBg = BegeEscuro,
    disabledText = CinzaVerde,
    switchTrack = CinzaVerde,
    track = BegeLinha,
    scrim = Color(0x8020251F)
)

/** Claro · fundo branco: o tema das telas do app. Igual ao Claro, com bg branco. */
val WhitePertinColors = LightPertinColors.copy(bg = Color(0xFFFFFFFF))

val DarkPertinColors = PertinColors(
    bg = Color(0xFF141813),
    surface = Grafite,
    surfaceRaised = Color(0xFF2A3029),
    surfaceHover = Color(0xFF2A3029),
    surfacePressed = Color(0xFF353C34),
    border = Color(0xFF2F362E),
    borderStrong = Color(0xFF6B776D),
    text = Bege,
    textMuted = VerdeClaro,
    textSubtle = VerdeSalvia,
    primary = Color(0xFF4C9A63),
    primaryHover = Color(0xFF5AA970),
    primaryPressed = Color(0xFF6AB77F),
    onPrimary = Color(0xFF0B1A0F),
    primarySoft = Color(0xFF173622),
    primarySoftHover = Color(0xFF1E4429),
    onPrimarySoft = VerdeClaro,
    primaryText = Color(0xFF7DBE8E),
    accent = VerdeLima,
    accentHover = Color(0xFFC6DE45),
    onAccent = VerdePertin,
    success = Color(0xFF7DBE8E),
    successSoft = Color(0xFF12301C),
    warning = Color(0xFFE6B450),
    warningSoft = Color(0xFF3A2C0E),
    danger = Color(0xFFE08A7C),
    dangerHover = Color(0xFFE9A094),
    onDanger = Color(0xFF141813),
    dangerSoft = Color(0xFF3B1712),
    focusRing = Color(0xFF7DBE8E),
    focusRingSoft = Color(0xFF1E4A2C),
    inverseSurface = Bege,
    onInverse = Grafite,
    inversePrimary = VerdePertin,
    disabledBg = Color(0xFF2A3029),
    disabledText = Color(0xFF6B776D),
    switchTrack = VerdeTexto,
    track = Color(0xFF2F362E),
    scrim = Color(0x99000000)
)

val LocalPertinColors = staticCompositionLocalOf { LightPertinColors }
```

## 3. Type.kt

Fredoka (títulos) e Inter (texto e interface), do Google Fonts ([OFL](https://en.wikipedia.org/wiki/SIL_Open_Font_License)). Use **Downloadable Fonts** ou baixe os `.ttf` para `res/font/`.

```kotlin
// build.gradle: implementation("androidx.compose.ui:ui-text-google-fonts:<versão do Compose>")
// res/values/font_certs.xml: certificados do provider (template "Downloadable Fonts" do Android Studio)
package app.ui.theme

import androidx.compose.material3.Typography
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.googlefonts.Font
import androidx.compose.ui.text.googlefonts.GoogleFont
import androidx.compose.ui.unit.em
import androidx.compose.ui.unit.sp

private val provider = GoogleFont.Provider(
    providerAuthority = "com.google.android.gms.fonts",
    providerPackage = "com.google.android.gms",
    certificates = R.array.com_google_android_gms_fonts_certs,
)

val Fredoka = FontFamily(
    Font(GoogleFont("Fredoka"), provider, FontWeight.SemiBold),
    Font(GoogleFont("Fredoka"), provider, FontWeight.Bold),
)
val Inter = FontFamily(
    Font(GoogleFont("Inter"), provider, FontWeight.Normal),
    Font(GoogleFont("Inter"), provider, FontWeight.Medium),
    Font(GoogleFont("Inter"), provider, FontWeight.SemiBold),
    Font(GoogleFont("Inter"), provider, FontWeight.Bold),
)

private fun style(family: FontFamily, size: Int, line: Int, weight: FontWeight, tracking: Double = 0.0) = TextStyle(
    fontFamily = family, fontSize = size.sp, lineHeight = line.sp,
    fontWeight = weight, letterSpacing = tracking.em,
)

val PertinTypography = Typography(
    displayMedium  = style(Fredoka, 36, 44, FontWeight.Bold, -0.01),   // display-lg
    displaySmall   = style(Fredoka, 30, 38, FontWeight.Bold, -0.01),   // display-md
    headlineMedium = style(Fredoka, 24, 32, FontWeight.SemiBold),      // headline-lg
    headlineSmall  = style(Fredoka, 20, 28, FontWeight.SemiBold),      // headline-md
    titleLarge     = style(Fredoka, 18, 26, FontWeight.SemiBold),      // headline-sm
    titleMedium    = style(Inter, 16, 24, FontWeight.SemiBold),
    bodyLarge      = style(Inter, 16, 24, FontWeight.Normal),          // body-lg
    bodyMedium     = style(Inter, 14, 20, FontWeight.Normal),          // body-md
    bodySmall      = style(Inter, 12, 16, FontWeight.Normal),          // body-sm
    labelLarge     = style(Inter, 14, 20, FontWeight.SemiBold),        // label-lg
    labelMedium    = style(Inter, 12, 16, FontWeight.Medium),          // label-md
    labelSmall     = style(Inter, 11, 16, FontWeight.Medium, 0.02),    // label-sm
)
```

### Estilos de componente

Use estes estilos além da tipografia Material 3, conforme os [tokens oficiais](tokens.json):

```kotlin
val OptionTitle = style(Inter, 16, 24, FontWeight.SemiBold)
val SelectionTitle = style(Inter, 16, 24, FontWeight.Medium)
val SelectionTitleActive = style(Inter, 16, 24, FontWeight.Bold)
val CardBrandText = style(Inter, 10, 12, FontWeight.Bold)
```

OptionCard e PaymentOption escolhem o estilo conforme `selected`, com `selectable` e semântica de escolha única, sem desenhar radio ou check. Exponha o estado selecionado ao TalkBack. IconButton de remoção usa a cor semântica `danger`, área de toque mínima de 48dp e descrição contextual. CartItem e nomes de produto usam `maxLines = 1` e `TextOverflow.Ellipsis`, preservando o nome completo na semântica.

Traduza CardBrand, CategoryItem, CalloutCard e PageIndicator conforme suas [especificações](components/README.md). O indicador de página anuncia a etapa e não recebe ação de toque. O tamanho de referência de 390×844 não limita o layout nativo: preserve temas, fonte ampliada, insets e adaptação à janela.

## 4. Shape.kt e Dimens.kt

Cantos circulares com `RoundedCornerShape`, com os mesmos valores dos tokens oficiais e da web. Use `PertinShape` nos componentes; `PertinShapes` (M3) usa os mesmos raios para os componentes Material.

```kotlin
package app.ui.theme

import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.Shapes
import androidx.compose.ui.unit.dp

object PertinShape {
    val xs  = RoundedCornerShape(4.dp)   // radius-xs — checkbox
    val sm  = RoundedCornerShape(6.dp)   // radius-sm — chips, miniaturas
    val md  = RoundedCornerShape(8.dp)   // radius-md — inputs, botão sm, teclas
    val lg  = RoundedCornerShape(11.dp)  // radius-lg — botões, cards, alerts, snackbar, FAB
    val xl  = RoundedCornerShape(15.dp)  // radius-xl — dialogs, botão lg
    val xxl = RoundedCornerShape(topStart = 18.dp, topEnd = 18.dp) // radius-2xl — topo do bottom sheet
    val full = CircleShape               // radius-full — cápsulas
}

val PertinShapes = Shapes(
    extraSmall = RoundedCornerShape(4.dp),
    small      = RoundedCornerShape(8.dp),
    medium     = RoundedCornerShape(11.dp),
    large      = RoundedCornerShape(15.dp),
    extraLarge = RoundedCornerShape(18.dp),
)

object Space {
    val s0 = 0.dp; val s1 = 4.dp; val s2 = 8.dp; val s3 = 12.dp; val s4 = 16.dp; val s5 = 20.dp
    val s6 = 24.dp; val s8 = 32.dp; val s10 = 40.dp; val s12 = 48.dp; val s16 = 64.dp
}

object Size {
    val touchTarget = 48.dp
    val controlSm = 40.dp; val controlMd = 48.dp; val controlLg = 56.dp
    val iconSm = 16.dp; val iconMd = 20.dp; val iconLg = 24.dp
    val appBar = 64.dp; val navBar = 80.dp
}

object Elevation { val none = 0.dp; val sm = 1.dp; val md = 3.dp; val lg = 6.dp; val xl = 12.dp }

object StateAlpha { const val hover = 0.08f; const val pressed = 0.12f; const val disabled = 0.38f }
```

## 5. Theme.kt

O Pertin alimenta o `MaterialTheme` (para que os componentes M3 já saiam no estilo certo) e expõe os tokens completos em `PertinTheme.colors`.

```kotlin
package app.ui.theme

import androidx.compose.foundation.isSystemInDarkTheme
import androidx.compose.material3.*
import androidx.compose.runtime.*

private fun PertinColors.toM3(dark: Boolean) = (if (dark) darkColorScheme() else lightColorScheme()).copy(
    primary = primary, onPrimary = onPrimary,
    primaryContainer = primarySoft, onPrimaryContainer = onPrimarySoft,
    secondary = primary, onSecondary = onPrimary,
    secondaryContainer = primarySoft, onSecondaryContainer = onPrimarySoft,
    background = bg, onBackground = text,
    surface = bg, onSurface = text,
    surfaceVariant = surfaceHover, onSurfaceVariant = textMuted,
    surfaceContainerLowest = bg, surfaceContainerLow = surface,
    surfaceContainer = surfaceRaised, surfaceContainerHigh = surfaceRaised, surfaceContainerHighest = surfacePressed,
    outline = borderStrong, outlineVariant = border,
    error = danger, onError = onDanger, errorContainer = dangerSoft, onErrorContainer = danger,
    inverseSurface = inverseSurface, inverseOnSurface = onInverse, inversePrimary = inversePrimary,
    scrim = scrim,
)

@Composable
fun PertinTheme(
    darkTheme: Boolean = isSystemInDarkTheme(),
    whiteBackground: Boolean = true, // telas do app: Claro · fundo branco
    content: @Composable () -> Unit,
) {
    val colors = when {
        darkTheme -> DarkPertinColors
        whiteBackground -> WhitePertinColors
        else -> LightPertinColors
    }
    CompositionLocalProvider(LocalPertinColors provides colors) {
        MaterialTheme(
            colorScheme = colors.toM3(darkTheme),
            typography = PertinTypography,
            shapes = PertinShapes,
            content = content,
        )
    }
}

object PertinTheme {
    val colors: PertinColors @Composable @ReadOnlyComposable get() = LocalPertinColors.current
}
```

Desligue o *dynamic color* (Material You) para manter a identidade: não use `dynamicLightColorScheme`.

## 6. Exemplo — Button primary

```kotlin
@Composable
fun PertinButton(
    text: String,
    onClick: () -> Unit,
    modifier: Modifier = Modifier,
    variant: ButtonVariant = ButtonVariant.Primary,
    enabled: Boolean = true,
    loading: Boolean = false,
) {
    val c = PertinTheme.colors
    val (container, content) = when (variant) {
        ButtonVariant.Primary   -> c.primary to c.onPrimary
        ButtonVariant.Accent    -> c.accent to c.onAccent
        ButtonVariant.Soft      -> c.primarySoft to c.onPrimarySoft
        ButtonVariant.Danger    -> c.danger to c.onDanger
        ButtonVariant.Secondary -> c.bg to c.text
        ButtonVariant.Ghost     -> Color.Transparent to c.primaryText
    }
    Button(
        onClick = onClick,
        enabled = enabled && !loading,
        modifier = modifier.heightIn(min = Size.controlMd),
        shape = PertinShape.lg, // sm: PertinShape.md · lg: PertinShape.xl
        colors = ButtonDefaults.buttonColors(
            containerColor = container, contentColor = content,
            disabledContainerColor = c.disabledBg, disabledContentColor = c.disabledText,
        ),
        border = if (variant == ButtonVariant.Secondary) BorderStroke(1.dp, c.borderStrong) else null,
        contentPadding = PaddingValues(horizontal = Space.s5),
        elevation = null,
    ) {
        if (loading) CircularProgressIndicator(Modifier.size(18.dp), color = content, strokeWidth = 2.dp)
        else Text(text, style = MaterialTheme.typography.labelLarge)
    }
}

enum class ButtonVariant { Primary, Accent, Secondary, Soft, Ghost, Danger }
```

O ripple do Material já aplica o estado *pressed* (≈ `opacity-pressed`) e o foco por teclado; o hover vem de `MutableInteractionSource` em dispositivos com ponteiro.

## 7. Views/XML (opcional)

Para telas legadas, gere `res/values/colors.xml` e `res/values-night/colors.xml` com os mesmos nomes semânticos (`pertin_primary`, `pertin_on_primary`, …) e aponte o tema `Theme.Material3.DayNight.NoActionBar` para eles.
