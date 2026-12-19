/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number}
 */
var threeSumClosest = function (nums, target) {
    /* 
        this is also like triplet sum, but here we need the closet to the target so to identify that we need difference of sum and target lesser the difference closer to the target and best case is if the sum is equal to target then difference is zero;
     */
    let max_diff = Infinity
    let n = nums.length
    nums.sort((a,b)=>a-b)
    let result
    for (let i = 0; i < n - 2; i++) {
        let left = i + 1
        let right = n - 1
        while (left < right) {
            let sum = nums[left] + nums[right] + nums[i]
            if(sum === target){
                return sum
            }
            let diff = Math.abs(target - sum)
            if (max_diff > diff) {
                max_diff = diff
                result = sum
            }
            if(sum<target){
                left++
            }else{
                right--
            }
        }

    }
    return result

};