/**
 * @param {string} s
 * @return {boolean}
 */
var isValid = function(s) {
    
    let st=[];

    for(let c of s){
        if(c==='{' || c==='(' || c==='['){
           st.push(c);
        }
     else if(c==='}'){
        if(st.length ==0 || st[st.length-1] !=='{') return false;
        st.pop();
     }
    
     else if(c===')'){
        if(st.length ==0 || st[st.length-1] !=='(') return false;
        st.pop();
     }

      else if(c===']'){
        if(st.length ==0 || st[st.length-1] !=='[') return false;
        st.pop();
     }
        
    }
    return st.length===0;

    
};
