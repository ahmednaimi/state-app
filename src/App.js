import React, { Component } from "react";
import "./App.css";

class App extends Component {
  constructor(props) {
    super(props);

    // ✅ Initial state
    this.state = {
      person: {
        fullName: "Lionel Messi",
        bio: "Professional football player widely regarded as one of the greatest of all time.",
        imgSrc:
          "https://img.uefa.com/imgml/TP/players/1/history/95803.jpg?imwidth=36",
        profession: "Footballer",
      },
      shows: false, // initially hidden
      timeSinceMount: 0, // time counter (in seconds)
    };

    this.timer = null; // variable to store interval ID
  }

  // ✅ Toggle show/hide profile
  toggleShow = () => {
    this.setState((prevState) => ({
      shows: !prevState.shows,
      timeSinceMount: 0, // reset timer whenever profile is shown again
    }));
  };

  // ✅ Lifecycle: called after each re-render
  componentDidUpdate(prevProps, prevState) {
    // When profile becomes visible
    if (!prevState.shows && this.state.shows) {
      this.startTimer();
    }

    // When profile is hidden
    if (prevState.shows && !this.state.shows) {
      this.stopTimer();
    }
  }

  // ✅ Lifecycle: clear interval when component unmounts
  componentWillUnmount() {
    this.stopTimer();
  }

  // ✅ Start timer when profile is shown
  startTimer = () => {
    this.timer = setInterval(() => {
      this.setState((prevState) => ({
        timeSinceMount: prevState.timeSinceMount + 1,
      }));
    }, 1000);
  };

  // ✅ Stop timer when profile is hidden
  stopTimer = () => {
    clearInterval(this.timer);
  };

  render() {
    const { person, shows, timeSinceMount } = this.state;

    return (
      <div
        className="App"
        style={{
          textAlign: "center",
          padding: "30px",
          fontFamily: "Arial, sans-serif",
        }}
      >
        {/* Toggle Button */}
        <button
          onClick={this.toggleShow}
          style={{
            padding: "10px 20px",
            backgroundColor: shows ? "#ff4d4d" : "#4CAF50",
            color: "white",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
            marginBottom: "20px",
            transition: "background-color 0.3s ease",
          }}
        >
          {shows ? "Hide Profile" : "Show Profile"}
        </button>

        {/* Conditional Rendering */}
        {shows && (
          <div
            style={{
              border: "1px solid #ddd",
              borderRadius: "15px",
              padding: "20px",
              width: "320px",
              margin: "0 auto",
              boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
              backgroundColor: "#f9f9f9",
            }}
          >
            <img
              src={person.imgSrc}
              alt={person.fullName}
              style={{
                width: "100%",
                borderRadius: "10px",
                marginBottom: "15px",
                transition: "transform 0.3s ease-in-out",
              }}
              onMouseOver={(e) =>
                (e.currentTarget.style.transform = "scale(1.05)")
              }
              onMouseOut={(e) =>
                (e.currentTarget.style.transform = "scale(1)")
              }
            />
            <h2>{person.fullName}</h2>
            <p style={{ fontStyle: "italic" }}>{person.bio}</p>
            <h4 style={{ color: "#555" }}>{person.profession}</h4>

            {/* Timer */}
            <p style={{ marginTop: "15px", color: "#888" }}>
              ⏱ Time since mounted: <strong>{timeSinceMount}s</strong>
            </p>
          </div>
        )}
      </div>
    );
  }
}

export default App;
