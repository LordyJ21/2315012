function knap(task,cap){

    const n = task.length;
    const dp = Array.from(
        {length : n+1},
        () => Array(cap+1).fill(0)
    );

    for(let i=1;i<=n;i++){
        const hrs = task[i-1].duration;
        const score = task[i-1].score;
        for (let w=0;w<=cap;w++){
            if (hrs<=w) {
                dp[i][w] = Math.max(score + dp[i - 1][w - hrs],dp[i - 1][w]);
            } else {
                dp[i][w]=dp[i - 1][w];
            }
        }
    }

    let w = cap;
    const sel=[];

    for(let i=n;i>0;i--){
        if(dp[i][w]!==dp[i-1][w]){
            sel.push(task[i - 1]);
            w-=task[i - 1].duration;
        }
    }
     return sel.reverse();
}

module.exports = knap;