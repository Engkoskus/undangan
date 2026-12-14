import React from "react";
import { Composition } from "remotion";
import { WeddingAd } from "./WeddingAd";

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="WeddingAd"
      component={WeddingAd}
      durationInFrames={450}
      fps={30}
      width={1080}
      height={1920}
    />
  );
};
