import React from "react";
import DestinationCard from "./DestinationCard"; 

function Home() {
  const destinations = [
    { name: "Paris", image: "./download.jpeg" },
    { name: "Maldives", image: "./Maldives.jpeg" },
    { name: "Switzerland", image: "./Switzerland.jpg" },
  ];

  return (
    <section className="home">
      <h2>Popular Destinations</h2>
      <div className="destinations">
        {destinations.map((d, i) => (
          <DestinationCard key={i} name={d.name} image={d.image} />
        ))}
      </div>
    </section>
  );
}

export default Home;
