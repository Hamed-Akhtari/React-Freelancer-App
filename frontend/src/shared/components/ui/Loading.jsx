import { ThreeDots } from "react-loader-spinner";

function Loading({
  width = "70",
  height = "40",
  color = "var(--color-primary-900)",
}) {
  return (
    <ThreeDots
      height={height}
      width={width}
      radius={9}
      color={color}
      wrapperStyle={{
        display: "flex",
        justifyContent: "center",
      }}
    />
  );
}

export default Loading;
