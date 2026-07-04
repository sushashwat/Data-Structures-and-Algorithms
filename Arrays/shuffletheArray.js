nums = [ 1,2,2,3,4,4,3,2,1]; n=4
var shuffle = function(nums, n) {
    let ans = [];

    for (let i = 0; i < n; i++) {
        ans.push(nums[i]);
        ans.push(nums[i + n]);
    }

    return ans;
};