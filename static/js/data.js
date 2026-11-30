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
    {ref:73,target:74,text:'Change the bedding from floral to checked.',paper:true,altRef:'A bed with a floral bedspread.',altTarget:'The corresponding bed with a yellow checked bedspread.'},
    {ref:77,target:78,text:'Change the bedspread from floral to striped.',altRef:'A white bedspread with a subtle floral pattern.',altTarget:'The corresponding bed with a striped white bedspread.'}]},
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
