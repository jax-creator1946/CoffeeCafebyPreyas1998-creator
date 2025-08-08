import React from 'react'
import Header from '../Header/Header'
import Feature from '../Features/Feature'
import coffee from '../../assets/images/5568.avif'
import dessert from '../../assets/images/dessert.jpeg'
import Reviews from '../Reviews/Reviews'


const Home = () => {
  const coffeeFeatures = [
    {
        l:"OUR COFFEE",
      title: "Experience  Crafted with Passion",
      description: "We’re not just brewing coffee — we’re crafting memories. From ethically sourced beans to expert baristas, every cup tells a story of care and quality.",
      img: coffee,
      points: ["CAPPUCCINO", "LATTE", "ARABICA"],
      btnLabel: "MORE MENU"
    },
    {
                l:"Service",

      title: "Cozy Ambience",
      description: "Enjoy your coffee in a warm, welcoming environment perfect for work, chats, or relaxing.",
      img:dessert,
      points: ["Comfortable Seating", "Soothing Music", "Free Wi-Fi"],
      btnLabel: "Visit Us →"
    }
  ];

  return (
    <div>
      <Header />
      <div className="min-h-screen ">
        {coffeeFeatures.map((item, idx) => (
          <Feature key={idx} item={item} reverse={idx % 2 !== 0} />
        ))}
      </div>
      <Reviews/>    
    </div>
  );
};

export default Home;
