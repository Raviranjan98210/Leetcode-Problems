/**
 * @param {number} target
 * @param {number[]} nums
 * @return {number}
 */
var minSubArrayLen = function (target, nums) {
    let res = Infinity
    let sum = 0
    const n = nums.length
    let low = 0 
    let high = 0

    while(high < n) {
        sum = sum + nums[high]

        // check if this is >=target then we will have to reduce it to reach the as less as possible subarray
        while(sum >= target){
            let len = high-low+1 // subarray length
            res = Math.min(res,len)
            sum = sum - nums[low]
            low++
        }
        high++
    }
    if(res===Infinity)return 0
    return res

};