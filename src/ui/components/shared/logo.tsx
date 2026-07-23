/**
 * Shared Logo Component
 *
 * - /public/logo.svg — default (light backgrounds)
 * - /public/logo-dark.svg — inverted surfaces (e.g. footer on bg-foreground)
 *
 * @example
 * <Logo className="h-7 w-auto" />
 * <Logo className="h-7 w-auto" inverted />
 */

interface LogoProps {
	className?: string;
	/** Accessible label for the logo */
	ariaLabel?: string;
	/** Light logo for dark/inverted backgrounds (footer) */
	inverted?: boolean;
}

export const Logo = ({ className, ariaLabel = "Khareed Lo", inverted = false }: LogoProps) => {
	return (
		<div className={`inline-flex items-center gap-1.5 font-bold tracking-tight select-none ${className ?? ""}`} aria-label={ariaLabel}>
			<span className={`px-2.5 py-0.5 rounded text-sm font-black tracking-widest uppercase transition-all ${
				inverted ? "bg-white text-black" : "bg-foreground text-background"
			}`}>
				KHAREED
			</span>
			<span className={`font-black tracking-widest uppercase text-sm ${
				inverted ? "text-white text-opacity-90" : "text-foreground"
			}`}>
				LO
			</span>
		</div>
	);
};

