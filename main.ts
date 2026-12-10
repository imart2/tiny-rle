g=require('fs'),q=g.readdirSync(p='/input/')[0],
g.writeFileSync(`/output/${q.slice(0,-2)}out`,(''+g.readFileSync(p+q)).replace(/^.*\n|(.)\1*/g,(a,b)=>b?a.length+b:''))