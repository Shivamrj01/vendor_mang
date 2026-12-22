import Link from "next/link";

export default function Brand() {
  return (
    <Link className="brand" href="/" aria-label="Constructionsetu home">
      <span className="brand-mark" aria-hidden="true">
        <span /><span /><span />
      </span>
      <span>Constructionsetu</span>
    </Link>
  );
}
