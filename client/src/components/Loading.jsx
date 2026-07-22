import React from "react";
import { ThreeDots } from "react-loader-spinner";
const Loading = () => {
  return (
    <>
      <ThreeDots
        visible={true}
        height="80"
        width="80"
        color="gray"
        radius="9"
        ariaLabel="three-dots-loading"
        wrapperStyle={{}}
        wrapperClass=""
      />
    </>
  );
};

export default Loading;
