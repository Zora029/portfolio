'use client';

import { useState } from 'react';
import { jobs } from '@/constants';
import { Reveal } from '@/components';

const Jobs = () => {
  const [activeTabId, setActiveTabId] = useState(0);

  return (
    <section id="jobs" className="max-w-[700px]">
      <Reveal transitionDelay={0.2}>
        <h2 className="numbered-heading">Where I’ve Worked</h2>
        <div className="flex md:min-h-[340px] tabletS:block">
          <div
            className="relative z-[3] m-0 mb-[30px] w-max list-none p-0 mobileL:-ml-[25px] mobileL:w-[calc(100%+50px)] mobileL:pl-[25px] tabletS:-ml-[50px] tabletS:flex tabletS:w-[calc(100%+100px)] tabletS:overflow-x-auto tabletS:pl-[50px]"
            role="tablist"
            aria-label="Job tabs"
          >
            {jobs.map(({ company }, i) => (
              <button
                className={`link tabletS:flexCenter flex h-tab w-full items-center text-nowrap border-l-2 border-solid border-lightestnavy bg-transparent px-5 pb-0.5 pt-0 text-left font-mono text-xs hover:bg-lightnavy focus:bg-lightnavy tabletS:min-w-[120px] tabletS:border-b-2 tabletS:border-l-0 tabletS:px-[15px] tabletS:text-center tabletL:px-[15px] ${activeTabId === i ? 'border-green text-green' : 'text-slate'}`}
                key={i}
                role="tab"
                onClick={() => setActiveTabId(i)}
              >
                {company}
              </button>
            ))}
            <div className="highlight"></div>
          </div>

          <div className="relative ml-5 w-full tabletS:ml-0">
            {jobs.map(({ company, title, date, url, tasks }, i) => (
              <div
                className="h-auto w-full px-[5px] py-[10px]"
                key={i}
                role="tabpanel"
              >
                <h3 className="mb-0.5 text-xxl font-medium leading-[1.3]">
                  <span>{title}</span>
                  <span className="text-green">
                    &nbsp;@&nbsp;
                    <a href={url} className="inlineLink">
                      {company}
                    </a>
                  </span>
                </h3>
                <p className="mb-[25px] font-mono text-xs text-lightslate">
                  {date}
                </p>
                <ul className="fancyList">
                  {tasks.map((task, i) => (
                    <li key={i}>{task}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
};

export default Jobs;
