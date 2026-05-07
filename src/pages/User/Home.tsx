import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { logout } from "../../redux/authSlice";
import { useNavigate } from "react-router-dom";
import { api } from "../../services/api";

const Home = () => {
  const [signUrl, setSignUrl] = useState("");
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const generateDoc = async () => {
    const response = await api.generateDocument();
    console.log("response", response);
  };
  const uploadDoc = async () => {
    const response = await api.uploadDocument();
    console.log("response", response);
  };

  const initSign = async () => {
    const response = await api.initSignSession();
    setSignUrl(response.data.signUrl);
    console.log("response", response);
  };

  window.addEventListener("message", (event) => {
    // Always verify origin for security
    if (!event.origin.includes("https://market.lawblocks.io")) return;

    const { type, data } = event.data;

    switch (type) {
      case "LAWBLOCK_SIGN_LOADED":
        console.log("Document Loaded!");
        break;
      case "LAWBLOCK_SIGN_SUCCESS":
        console.log("Document signed!", data.documentId);
        // Handle success (e.g., redirect or show message)
        break;
      case "LAWBLOCK_SIGN_ERROR":
        console.error("Signing failed:", data.message);
        break;
    }
  });

  return (
    <div className="pt-3 mx-4">
      {/* <div>Logged in successfully</div> */}
      <button className="btn-primary btn px-3 mt-3" onClick={generateDoc}>
        Generate Document
      </button>
      <br />
      <button className="btn-primary btn px-3 mt-3" onClick={uploadDoc}>
        Upload Document
      </button>
      <br />
      <button className="btn-primary btn px-3 mt-3" onClick={initSign}>
        Init sign session
      </button>

      <iframe
        src={signUrl}
        title="LawBlock Digital Signature"
        allow="geolocation; microphone; camera"
        style={{ width: "100%", height: "80vh", border: "none" }}
      />
    </div>
  );
};

export default Home;
