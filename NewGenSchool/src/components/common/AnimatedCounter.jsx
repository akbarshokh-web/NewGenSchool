import { useSpring, animated } from '@react-spring/web';

/**
 * React Spring yordamida raqamlarni silliq jonlantiruvchi komponent
 */
export default function AnimatedCounter({ value = 0, suffix = '', decimals = 0 }) {
  const numericValue = Number(value) || 0;

  const props = useSpring({
    number: numericValue,
    from: { number: 0 },
    config: { tension: 120, friction: 18 }
  });

  return (
    <span className="inline-flex items-baseline gap-0.5 tabular-nums">
      <animated.span>
        {props.number.to((n) =>
          decimals > 0 ? n.toFixed(decimals) : Math.round(n).toLocaleString('uz-UZ')
        )}
      </animated.span>
      {suffix && <span>{suffix}</span>}
    </span>
  );
}
