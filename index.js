function Count_Vowels(S) {
    let vowels = "aeiouAEIOU";
    let count = 0;

    for (let i = 0; i < S.length; i++) {
        if (vowels.includes(S[i])) {
            count++;
        }
    }
    return count;
}

function Count_Consonants(S) {
    let vowels = "aeiouAEIOU";
    let count = 0;

    for (let i = 0; i < S.length; i++) {
        let ch = S[i];
        if ((ch >= 'A' && ch <= 'Z') || (ch >= 'a' && ch <= 'z')) {
            if (!vowels.includes(ch)) {
                count++;
            }
        }
    }
    return count;
}


let S = "HelloWorld";
console.log("Vowels:", Count_Vowels(S));       
console.log("Consonants:", Count_Consonants(S)); 
