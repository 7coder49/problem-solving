// 1 Longest Substring Without Repeating Characters

function longSub(s){
    let sub=''
    
    for(let i=0;i<s.length;i++){
        // let temp = s[i]
        let u = {[s[i]]: true}
        for(let j=i+1;j<s.length;j++){
            if(!u[s[j]]){
                // temp += s[j]
                u[s[j]] = true
                if(Object.keys(u).length > sub.length){
                    sub = Object.keys(u).join('');
                }
            }else break;
            
        }
    }
    
    return sub
}

console.log(longSub('Ayyanar'))

// 2 