import HeroSection from '../components/HeroSection'
import Navbar from '../components/Navbar'

<div className="min-h-screen w-full relative">
  {/* Azure Depths */}
  <div
    className="absolute inset-0 z-0"

  />
  {/* Your Content/Components */}
</div>


function ActualHome() {
  return (
    <div className='min-h-screen relative overflow-clip'
      style={{
        background: "radial-gradient(125% 125% at 50% 100%, #000000 40%, #010133 100%)",
      }}>
      <Navbar />
      <HeroSection/>
    </div>
  )
}

export default ActualHome
