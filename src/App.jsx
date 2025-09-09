import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";

function App() {
  // const [count, setCount] = useState(0);

  return (
    <>
      <div className="content">
        <div className="signin">
          <div className="form">
            <div className="display picture">
              <img src={reactLogo} alt="" />
            </div>
            <div className="txt signin">
              <h2>Welcome Back, User!</h2>
              <h1>User Tracking System</h1>
              <p>For all your user tracking needs!</p>
            </div>
            <form action="" className="signIn">
              <input type="text" />
              <input type="text" />
              <button type="submit">Confirm</button>
            </form>
            
            <div className="btn sign">
              <div>Sign In</div>
              <div>Sign Up</div>
            </div>
          </div>
        </div>
        <div className="signup">
          <div className="form">
            <div className="display picture">
              <img src={reactLogo} alt="" />
            </div>
            <div className="txt signup">
              <h2>Welcome, New User!</h2>
              <h1>User Tracking System</h1>
              <p>For all your user tracking needs!</p>
            </div>
            <form action="" className="signUp">
              <input type="text" />
              <input type="text" />
              <input type="text" />
              <button type="submit">Register</button>
            </form>
          </div>
          <div className="btn sign">
            <div>Sign In</div>
            <div>Sign Up</div>
          </div>
        </div>
        <div className="userProfile">
          <div className="card profile user">
            <div className="display picture">
              <img src="" alt="" />
            </div>
            <div className="txt profile user">
              <h2>Hi, User!</h2>
              <h1>Did you know?</h1>
              <p>
                You're our n number user. You've been with us for n days since
                the n/n/n.
              </p>
            </div>
            <form action="" className="updateInfo">
              <input type="text" />
              <input type="text" />
              <button type="submit">Update</button>
            </form>
            <form action="" className="userInfo">
              <h2>Tell us more about yourself!</h2>
              <input type="text" />
              <input type="text" />
              <input type="text" />
              <input type="text" />
              <input type="text" />
              <button type="submit">Submit</button>
            </form>
          </div>
        </div>
        <div className="adminProfile">
          <div className="card profile admin">
            <div className="display picture">
              <img src="" alt="" />
            </div>
            <div className="txt profile admin">
              <h2>Hi, User!</h2>
              <h1>Did you know?</h1>
              <p>You're our n number user and only n out of n admins.</p>
            </div>
            <form action="" className="updateInfo">
              <input type="text" />
              <input type="text" />
              <button type="submit">Update</button>
            </form>
            <div className="data user">View User Data</div>
          </div>
          <div className="userData">
            <div className="close">
              =--
              {/* <img src="" alt="" srcset="" /> */}
            </div>
            <table>
              <tr>
                <th>ID</th>
                <th>Username</th>
                <th>Lucky Number</th>
                <th>Favourite Color</th>
                <th>Favourite Shape</th>
                <th>Programmer</th>
                <th>Languages</th>
                <th></th>
              </tr>
              <tr>
                <td>1</td>
                <td>Seth</td>
                <td>27</td>
                <td>Blue</td>
                <td>Circle</td>
                <td>Yes</td>
                <td>JavaScript</td>
                <td>
                  <div className="btn view data">View</div>
                </td>
              </tr>
              <tr>
                <td>1</td>
                <td>Seth</td>
                <td>27</td>
                <td>Blue</td>
                <td>Circle</td>
                <td>Yes</td>
                <td>JavaScript</td>
                <td>
                  <div className="btn view data">View</div>
                </td>
              </tr>
              <tr>
                <td>1</td>
                <td>Seth</td>
                <td>27</td>
                <td>Blue</td>
                <td>Circle</td>
                <td>Yes</td>
                <td>JavaScript</td>
                <td>
                  <div className="btn view data">View</div>
                </td>
              </tr>
              <tr>
                <td>1</td>
                <td>Seth</td>
                <td>27</td>
                <td>Blue</td>
                <td>Circle</td>
                <td>Yes</td>
                <td>JavaScript</td>
                <td>
                  <div className="btn view data">View</div>
                </td>
              </tr>
            </table>
          </div>
        </div>
      </div>
      {/* <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div> */}
      {/* <h1>Vite + React</h1>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
        <p>
          Edit <code>src/App.jsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p> */}
    </>
  );
}

export default App;
