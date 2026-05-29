import Navigation from '../components/navbar'
import Footer from '../components/footer'


const photos = [
  { src: '/public/globe.svg', alt: 'Globe icon', caption: 'Web Development' },
  { src: '/public/next.svg', alt: 'Next.js logo', caption: 'Next.js Project' },
  { src: '/public/vercel.svg', alt: 'Vercel logo', caption: 'Deployed on Vercel' },
  { src: '/public/file.svg', alt: 'File icon', caption: 'My Projects' },
  { src: '/public/window.svg', alt: 'Window icon', caption: 'UI Design' },
]

export default function GalleryPage() {
  return (
    <>
      <Navigation />
      <section className="page-section"
        style={{ paddingTop: '120px' }}
      >
        <p className="section-tag">Gallery</p>
        <h1>My Gallery</h1>
        <p className="hint">
          Replace the src paths below with your own images in the /public folder.
        </p>
        <div className="gallery-grid">
          {photos.map(p => (
            <div className="gallery-item" key={p.caption}>
              <img src={p.src} alt={p.alt} />
              <p>{p.caption}</p>
            </div>
          ))}
        </div>
      </section>
      <Footer />
    </>
  )
}