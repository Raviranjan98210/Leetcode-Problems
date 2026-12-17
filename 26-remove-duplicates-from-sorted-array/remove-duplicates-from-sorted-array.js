/**
 * @param {number[]} nums
 * @return {number}
 */
var removeDuplicates = function(nums) {
  let p1=0
  for(let p2=1; p2<nums.length; p2++){
    if(nums[p2]!== nums[p1]){
        [nums[p1+1],nums[p2]] = [nums[p2],nums[p1+1]]
        p1++
    }
  }
 return p1+1
};