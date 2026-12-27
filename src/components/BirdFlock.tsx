import './BirdFlock.css';

const formation = [
  'translate(0 0)',
  'translate(38 16) scale(.81)',
  'translate(74 -8) scale(.64)',
];

export default function BirdFlock() {
  return (
    <g className="flock-bank">
      {formation.map(position => (
        <g key={position} className="flock-member" transform={position}>
          <g className="bird">
            <path d="M-5 0Q-3-2 0-1L7 0 4 1 6 2Q1 2-5 0Z" />
            {[-1, 1].map(side => (
              <g key={side} transform={`scale(${side} 1)`}>
                <g className="bird-wing">
                  <path d="M-1 0Q3-4 9-4L9-2Q5-2 1 2Z" />
                  <path className="bird-tip" d="M8-4Q13-5 18-3Q13-3 8-2Z" />
                </g>
              </g>
            ))}
          </g>
        </g>
      ))}
    </g>
  );
}
