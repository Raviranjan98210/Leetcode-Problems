/**
 * @param {number[]} nums
 * @return {number[][]}
 */
var threeSum = function (nums) {
    /*3 sum can be solved as two sum lets see how
        so for 3 sum if we see brute force we need 3 loop 
        for(i){for(j){for(k){
            nums[i]+nums[j]+nums[k] === 0 then return {nums[i],nums[j],nums[k]}
        }}}
        so we will convert in 2 sum that we have already solved    nums[j] nums[j]
        nums[i] +   x +    y       = 0
        x+y= -nums[i]
        so this is 2 sum now but for 2 sum with 2 pointer we array should be sorted now lets solve the problem
     */

    nums.sort((a, b) => a - b)
    let result = []
    for (let i = 0; i < nums.length - 2; i++) {
        if (i > 0 && nums[i] === nums[i - 1]) { continue }
        let left = i + 1
        let right = nums.length - 1
        let target = -1 * nums[i]
        while (left < right) {
            let sum = nums[left] + nums[right]
            if (sum === target) {
                result.push([nums[i], nums[left], nums[right]])
                left++
                right--
                while ( nums[left] === nums[left - 1]) {
                    left++
                }
                while (nums[right] === nums[right + 1]) {
                    right--
                }
            } else if (sum < target) {
                left++
            } else {
                right--
            }
        }
    }
    console.log(result)
    return result
};