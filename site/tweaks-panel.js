function useTweaks(d){var s=React.useState(d);return[s[0],React.useCallback(function(k,v){var e=typeof k==="object"&&k?k:{[k]:v};s[1](function(p){return Object.assign({},p,e)})},[])]}
var __tnull=function(){return null};
Object.assign(window,{useTweaks:useTweaks,TweaksPanel:__tnull,TweakSection:__tnull,TweakRow:__tnull,TweakSlider:__tnull,TweakToggle:__tnull,TweakRadio:__tnull,TweakSelect:__tnull,TweakText:__tnull,TweakNumber:__tnull,TweakColor:__tnull,TweakButton:__tnull});
