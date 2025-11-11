import img1 from '../assets/img1.jpg';

const Hero = () => {
  return (
    <div className="flex items-center justify-between mx-24 mt-10 min-h-[500px]">
      {/* Text */}
      <div className="w-[400px]">
        <h1 className="text-4xl text-black font-semibold mb-3">Midhun Binoy - Full Stack Developer</h1>
        <p className="mb-4">Building elegant and efficient web solutions from front to back.</p>
        <div className="space-x-2">
          <button className="p-3 bg-blue-500 text-white rounded-md">View My Work</button>
          <button className="bg-gray-500 text-white p-3 rounded-md">Get In Touch</button>
        </div>
      </div>
      {/* Image */}
      <div className='rounded-lg overflow-hidden'>
        <img src={img1} alt="img1" className='w-[500px]' />
      </div>
    </div>
  );
};

export default Hero;
