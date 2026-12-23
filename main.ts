import{readdirSync,readFileSync,writeFileSync}from'fs' // sort TSV by second field, numeric-aware
for(const f of readdirSync('/input')){
 const r=readFileSync('/input/'+f,'utf8').split('\n').filter(Boolean)
 const k=(x:string)=>x.split('\t')[1].split(/(\d+)/).filter(Boolean).map(t=>/^\d+$/.test(t)?[0,BigInt(t),'']:[1,0n,t])
 r.sort((a,b)=>{const A=k(a),B=k(b);for(let i=0;i<Math.max(A.length,B.length);i++){if(!A[i])return-1;if(!B[i])return 1;if(A[i][0]!=B[i][0])return(A[i][0]as number)-(B[i][0]as number);if(A[i][1]!=B[i][1])return A[i][1]<B[i][1]?-1:1;if(A[i][2]!=B[i][2])return(A[i][2]as string)<(B[i][2]as string)?-1:1}return 0})
 writeFileSync('/output/'+f.replace(/\.in$/,'.out'),r.join('\n')+'\n')
}
