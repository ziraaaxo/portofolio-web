// Project screenshot cover with soft misty-forest framing.

export default function ProjectThumb({ src, alt }) {
  return (
    <div className="thumb">
      <img className="thumb__img" src={src} alt={alt} loading="lazy" />
    </div>
  )
}
