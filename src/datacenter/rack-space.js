// Rack-local metres. The open cabinet is 1.25 m deep. Reserve space
// behind the front rim for a closed door, including latches and lining.
// These are design clearances in the scene, not vendor specifications.
export const rackSpace=Object.freeze({
 setback:.120,
 doorInside:.605,
 channelNear:.454,
 channelFar:.320,
 channelEdge:.332,
 guideNear:.509,
 guideLimit:.584
});
export const faceZ=.565-rackSpace.setback;
