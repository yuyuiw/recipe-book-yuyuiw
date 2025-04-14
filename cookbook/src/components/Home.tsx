import headshot from './images/headshot.jpg';
const Home = () => {
  return (
    <div className='flex justify-between max-h-[calc(100dvh-6rem)] overflow-hidden'>

      <div className='flex w-2/5 justify-center self-center aspect-square m-30'>
        <img src={headshot} className="w-full h-full object-cover rounded-full"/>
      </div>

      <div className='mt-20 w-3/5 mr-30'>
        <h1 className='text-2xl'>About the Chef</h1>
        <br/>
        <div className='flex flex-col gap-3 overflow-y-auto h-full pr-2 pb-20'>
          <p>Hi, I'm Esther Yu and I'm the creator of Esther's Cookbook.</p>
          <p>With this cookbook, you can add your own recipes and delete them.</p>
          <p>You can add lots of features to your recipe, like ingredients, steps, and difficulty level.</p>
        </div>
      </div>
    </div>
  );
}
export default Home;