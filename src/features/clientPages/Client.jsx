import { BiBarChartAlt2, BiSolidUserAccount,BiHandicap } from "react-icons/bi";
import icon1 from "../../assets/Icons/icon1.png";
import icon2 from "../../assets/Icons/icon2.png";
import icon3 from "../../assets/Icons/icon3.png";
import icon4 from "../../assets/Icons/icon4.png";
import icon5 from "../../assets/Icons/icon5.png";
import icon6 from "../../assets/Icons/icon6.png";
import "./client.css";
function Client() {
  return (
    <div>
      <div className="client-title-heading">
        <h1>Our client</h1>
        <p>We have been working with some Fortune 500+ client</p>
      </div>
      <div className="client-icons">
        <img src={icon1} alt="logo 1" />
        <img src={icon2} alt="logo 2" />
        <img src={icon3} alt="logo 3" />
        <img src={icon4} alt="logo 4" />
        <img src={icon5} alt="logo 5" />
        <img src={icon6} alt="logo 6" />
      </div>
      {/* Client manager part */}
      <div className="client-manager">
        <h1>
          Manager your entire community <br /> in a single system
        </h1>
        <p>Who is NextCent suitable for?</p>
      </div>
      {/* client section components */}

      <div className="client-container-section">
        {/* First card 1 */}
        <div className="client_card">
          <BiSolidUserAccount size={24} />
          <h1>Membership Organisations</h1>
          <p>
            Our membership management software provides full automation of
            membership renewals and payments
          </p>
        </div>
        {/* First card 2 */}
        <div className="client_card">
          <BiBarChartAlt2 size={24}/>
          <h1>National Association</h1>
          <p>
            Our membership management software provides full automation of
            membership renewals and payments
          </p>
        </div>
        {/* First card 3 */}
        <div className="client_card">
          {/* <BiBarChartAlt2 size={24}/> */}
          <BiHandicap size={25} />
          <h1>Clubs And Groups</h1>
          <p>
            Our membership management software provides full automation of
            membership renewals and payments
          </p>
        </div>
      </div>
    </div>
  );
}

export default Client;
