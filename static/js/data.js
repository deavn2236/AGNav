// Reference → intended target. Instructions in the first example of every
// category match the supplied final manuscript, Fig. 3, verbatim.
const AGNAV_CATEGORIES = [
  {id:'color',name:'Color',group:'Intrinsic modification',description:'Change color while retaining the object’s identity.',examples:[
    {ref:12,target:11,text:'Change the roses from cream-pink to deep red.',paper:true,altRef:'Cream-pink roses in a vase on a dining table.',altTarget:'Deep red roses in the corresponding vase.'},
    {ref:9,target:10,text:'Change the bedding from red to green.',altRef:'A bed with red bedding.',altTarget:'The same bed with green bedding.'}]},
  {id:'material',name:'Material',group:'Intrinsic modification',description:'Change the object’s surface material.',examples:[
    {ref:50,target:49,text:'Change the sofa upholstery from fabric to leather.',paper:true,altRef:'A sofa with fabric upholstery.',altTarget:'The corresponding sofa with leather upholstery.'},
    {ref:48,target:47,text:'Change the armchair upholstery from fabric to leather.',altRef:'A gray fabric armchair.',altTarget:'A brown leather armchair in the same position.'}]},
  {id:'pattern',name:'Surface pattern',group:'Intrinsic modification',description:'Change surface markings and patterns.',examples:[
    {ref:73,target:74,text:'Change the bedding from floral to checked.',paper:true,altRef:'A bed with a floral bedspread.',altTarget:'The corresponding bed with a yellow checked bedspread.'}]},
  {id:'geometry',name:'Part geometry',group:'Intrinsic modification',description:'Change the geometry of a particular object part.',examples:[
    {ref:53,target:54,text:'Change the headboard from curved to rectangular.',paper:true,altRef:'A bed with a curved wooden headboard.',altTarget:'The corresponding bed with a rectangular headboard.'},
    {ref:57,target:58,text:'Change the wicker chair from a tall backrest to a low backrest.',altRef:'A wicker chair with a tall rounded backrest.',altTarget:'The wicker chair with a shorter backrest.'}]},
  {id:'state',name:'Target state',group:'Intrinsic modification',description:'Change the current state of the target object.',examples:[
    {ref:79,target:80,text:'Change the toilet lid from closed to open.',paper:true,altRef:'A toilet with its lid closed.',altTarget:'The corresponding toilet with its lid open.'},
    {ref:87,target:88,text:'Turn the television from off to on.',altRef:'A television with a dark screen.',altTarget:'The television displaying an image.'}]},
  {id:'component',name:'Component configuration',group:'Relational modification',description:'Change a component associated with the target.',examples:[
    {ref:23,target:24,text:'Add a patterned cushion to the chair.',paper:true,altRef:'A dark armchair without a cushion.',altTarget:'The same armchair with a patterned cushion.'},
    {ref:33,target:34,text:'Add a pink cushion to the sofa.',altRef:'A light sofa without a pink cushion.',altTarget:'The sofa with a pink cushion on its left side.'}]},
  {id:'context',name:'Context relation',group:'Relational modification',description:'Change a spatial relationship around the target.',examples:[
    {ref:37,target:38,text:'Move the toy truck to the left of the chair.',paper:true,altRef:'A toy truck to the right of a wooden chair.',altTarget:'The toy truck to the left of the chair.'},
    {ref:41,target:42,text:'Move the wooden table from in front of the sofa to its right.',altRef:'A wooden coffee table in front of a dark sofa.',altTarget:'The wooden table beside the sofa on the right.'}]}
];

// Final manuscript, Table 1. Each pair is [SR, SPL], in percent.
const AGNAV_RESULTS = [
  {name:'Mod-IIN',input:'image',values:[[31.3,11.2],[27.0,9.2],[35.7,13.6],[37.8,12.3],[42.2,14.0],[49.6,20.7],[41.9,17.7],[35.9,13.4]]},
  {name:'FGPrompt',input:'image',values:[[21.1,5.8],[19.6,4.5],[16.8,5.3],[22.0,5.9],[17.2,6.1],[17.3,3.2],[18.6,4.0],[19.1,5.0]]},
  {name:'DEBiT',input:'image',values:[[11.0,3.6],[3.2,1.5],[1.6,0.7],[1.2,0.0],[6.3,1.7],[7.1,1.9],[0.0,0.0],[5.1,1.7]]},
  {name:'ContextNav',input:'text',values:[[17.5,2.4],[23.8,3.4],[22.2,3.9],[18.3,3.9],[35.9,7.1],[20.5,3.1],[27.9,5.9],[22.2,3.7]]},
  {name:'GOAT',input:'image',values:[[10.6,4.5],[10.6,4.1],[10.8,4.0],[7.3,2.8],[15.6,2.9],[7.1,2.6],[11.6,4.7],[10.3,3.9]]},
  {name:'GOAT',input:'text',values:[[14.6,3.4],[19.6,6.0],[15.7,4.9],[12.2,3.8],[14.1,3.7],[13.4,5.5],[22.1,7.0],[16.0,4.8]]},
  {name:'ZSON',input:'image',values:[[28.1,16.0],[32.8,19.6],[40.0,20.1],[36.6,18.4],[35.9,19.6],[37.0,19.8],[43.0,20.7],[34.9,18.8]]},
  {name:'ZSON',input:'text',values:[[12.2,6.1],[23.3,12.6],[23.2,10.5],[12.2,6.1],[29.7,16.1],[21.3,9.7],[31.4,17.1],[20.4,10.3]]},
  {name:'PIN',input:'image + text',values:[[13.0,7.4],[14.3,8.2],[15.1,8.5],[17.1,10.7],[15.6,6.8],[12.6,7.5],[19.8,11.6],[14.7,8.4]]},
  {name:'Our baseline',input:'image + text',ours:true,values:[[47.6,20.4],[52.4,22.0],[57.8,24.4],[62.2,24.9],[51.6,23.9],[64.6,27.4],[64.0,31.2],[55.6,23.9]]}
];
