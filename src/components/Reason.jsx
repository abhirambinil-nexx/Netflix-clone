import "../style/Reason.css";
import Card from "../components/card";

const reasons=[
  {
    head:"Enjoy on your TV",
    content:"Watch on smart TVs, PlayStation, Xbox, Chromecast, Apple TV, Blu-ray players and more."
  },
  {
    head:"Download your shows to watch offline",
    content:"Save your favourites easily and always have something to watch."
  },
  {
    head:"Watch everywhere",
    content:"Stream unlimited movies and TV shows on your phone, tablet, laptop, and TV."
  },
  {
    head:"Create profiles for kids",
    content:"Send kids on adventures with their favourite characters in a space made just for them — free with your membership."
  }
];

function Reasons() {
  return (
    <section className="reasons">
      <h2 className="reasons-title">More reasons to join</h2>

      <div className="reasons-row">
        {reasons.map((reason,index) =>(
          <Card     
            key={index}
            head={reason.head} 
            content={reason.content}
          />))
        }
      </div>
    </section>
  );
}

export default Reasons;
