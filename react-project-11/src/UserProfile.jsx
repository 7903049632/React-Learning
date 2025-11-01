import style from "./css/UserProfile.module.css";

function UserProfile() {
  return (
    <div>
      <h1 className={style.heading}> User Profile</h1>

      <div>
        <div className={style.card}>
          <img
            className={style.img}
            src="https://th.bing.com/th/id/OIP.FaP83GCa5bTCofsqCD0OcgHaHl?w=172&h=180&c=7&r=0&o=5&dpr=1.7&pid=1.7"
            alt=""
          />

          <div className={style.textwrap}>
            <h4>Nikita saha</h4>
            <p>Software Developer</p>
          </div>
        </div>
      </div>
    </div>
  );
}
export default UserProfile;
