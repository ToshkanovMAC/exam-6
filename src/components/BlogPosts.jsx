
import blog1 from '../assets/blog1.png';
import blog2 from '../assets/blog2.png';
import blog3 from '../assets/blog3.png';
import blog4 from '../assets/blog4.png';
import arrowRight from '../assets/arrow-right.svg';

const blogs = [
  {
    id: 1,
    date: 'September 12',
    readTime: 'Read in 6 minutes',
    title: 'Cactus & Succulent Care Tips',
    text: 'Cacti are succulents are easy care plants for any home or patio.',
    image: blog1
  },
  {
    id: 2,
    date: 'September 13',
    readTime: 'Read in 2 minutes',
    title: 'Top 10 Succulents for Your Home',
    text: 'Best in hanging baskets. Prefers medium to high light.',
    image: blog2
  },
  {
    id: 3,
    date: 'September 15',
    readTime: 'Read in 3 minutes',
    title: 'Cacti & Succulent Care Tips',
    text: 'Cacti and succulents thrive in containers and because most are..',
    image: blog3
  },
  {
    id: 4,
    date: 'September 15',
    readTime: 'Read in 2 minutes',
    title: 'Best Houseplants Room By Room',
    text: 'The benefits of houseplants are endless. In addition to..',
    image: blog4
  }
];

function BlogPosts() {
  return (
    <section className="max-w-[1200px] mx-auto pb-20 px-4 xl:px-0">
      <div className="text-center mb-9 px-4">
        <h2 className="font-bold text-[24px] md:text-[30px] text-[#3D3D3D] mb-4">Our Blog Posts</h2>
        <p className="text-[#727272] text-[14px]">
          We are an online plant shop offering a wide range of cheap and trendy plants.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {blogs.map((blog, index) => (
          <div key={blog.id} className="bg-[#FBFBFB] hover:shadow-lg transition-shadow duration-300 pb-4 h-full flex flex-col">
            <div className="h-[200px] shrink-0 overflow-hidden">
              <img src={blog.image} alt={blog.title} className="w-full h-full object-cover" />
            </div>

            <div className="p-4 flex flex-col flex-grow">
              <p className="text-[#46A358] text-[13px] mb-2 font-medium">
                {blog.date}  {blog.readTime}
              </p>

              <h3 className="font-bold text-[18px] text-[#3D3D3D] mb-2 leading-[24px]">
                {blog.title}
              </h3>

              <p className="text-[#727272] text-[14px] leading-[22px] mb-4 flex-grow">
                {blog.text}
              </p>

              <div
                className="font-semibold text-[14px] transition flex items-center gap-2 mt-auto w-max text-[#3D3D3D] hover:text-[#46A358] group cursor-pointer">
                Read More
                <img src={arrowRight} alt="arrow" className="w-[16px] object-contain transition group-hover:filter group-hover:invert-[61%] group-hover:sepia-[48%] group-hover:saturate-[388%] group-hover:hue-rotate-[85deg] group-hover:brightness-[88%] group-hover:contrast-[91%]" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default BlogPosts;
