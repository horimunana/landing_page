import "./SpendClient.css";
import phoneScreen from "../../assets/images/moreImage.png";
function SpendClient() {
  return (
    <div>
      <div className="spend-image-content">
        <img src={phoneScreen} alt="screen phone" />
        <div className="spent-content">
          <h1>The unseen of spending three years at Pixelgrade</h1>
          <p>
            Lorem ipsum, dolor sit amet consectetur adipisicing elit. Ab autem
            neque maiores, veniam nisi fugiat quisquam rem rerum reprehenderit
            totam est sapiente omnis ea qui distinctio! Qui reprehenderit
          15  numquam pariatur. adipisicing elit. Ab autem neque maiores, veniam
            nisi fugiat quisquam rem rerum reprehenderit totam est sapiente
            omnis ea qui distinctio! Qui reprehenderit numquam pariatur.
          </p>
          <button>Learn more</button>
        </div>
      </div>
    </div>
  );
}

export default SpendClient;
