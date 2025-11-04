import React from 'react';

type Props = {
    progressStatus?: string;
}

const ProgressBar = ({progressStatus}: Props) => {
  return <div className="w-full bg-[#F4F1EA] rounded-full h-2.5 mt-6">
  <div className="bg-[#319A70] h-2.5 rounded-full" style={{ width: progressStatus || "0%" }}></div>
</div>
};

export default ProgressBar;
