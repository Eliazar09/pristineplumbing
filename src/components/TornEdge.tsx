interface TornEdgeProps {
  fill: string;
  flip?: boolean;
  className?: string;
}

export default function TornEdge({ fill, flip = false, className = "" }: TornEdgeProps) {
  return (
    <div
      className={`w-full overflow-hidden leading-none ${className}`}
      style={{ transform: flip ? "rotate(180deg)" : "none", display: "block", lineHeight: 0 }}
    >
      <svg
        viewBox="0 0 1440 55"
        preserveAspectRatio="none"
        className="w-full"
        style={{ height: "55px", display: "block" }}
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M0,42 L18,22 L36,38 L54,14 L72,34 L90,8 L108,30 L126,44 L144,18 L162,36 L180,10 L198,28 L216,20 L234,40 L252,6 L270,32 L288,16 L306,42 L324,10 L342,28 L360,18 L378,38 L396,8 L414,30 L432,22 L450,44 L468,12 L486,34 L504,20 L522,40 L540,6 L558,28 L576,16 L594,38 L612,10 L630,30 L648,20 L666,42 L684,8 L702,28 L720,18 L738,40 L756,12 L774,32 L792,20 L810,44 L828,10 L846,30 L864,16 L882,38 L900,8 L918,28 L936,20 L954,42 L972,12 L990,32 L1008,18 L1026,40 L1044,8 L1062,28 L1080,16 L1098,38 L1116,10 L1134,30 L1152,22 L1170,44 L1188,14 L1206,34 L1224,20 L1242,40 L1260,8 L1278,30 L1296,18 L1314,38 L1332,10 L1350,28 L1368,20 L1386,42 L1404,16 L1422,34 L1440,24 L1440,55 L0,55 Z"
          fill={fill}
        />
      </svg>
    </div>
  );
}
