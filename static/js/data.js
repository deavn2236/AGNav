// Reference → intended target. Instructions in the first example of every
// category match the supplied final manuscript, Fig. 3, verbatim.
const AGNAV_CATEGORIES = [
  {id:'color',name:'Color',group:'Intrinsic modification',description:'Change color while retaining the object’s identity.',examples:[
    {ref:12,target:11,text:'Change the roses from cream-pink to deep red.',paper:true,refPath:'static/images/examples/ppt-color-reference.webp',targetPath:'static/images/examples/ppt-color-target.webp',altRef:'Cream-pink roses in a vase on a dining table.',altTarget:'Deep red roses in the corresponding vase.'},
    {ref:21,target:22,text:'Change the sofa from brown to gray.',altRef:'A brown sofa in a living room.',altTarget:'The corresponding sofa in gray.'},
    {refPath:'static/images/examples/ppt-69.webp',targetPath:'static/images/examples/color-blue-chair.webp',text:'Change the armchair upholstery from gray to blue, keeping its woven texture unchanged.',generated:true,altRef:'An armchair with gray woven fabric upholstery.',altTarget:'Supplementary edit: the armchair with blue woven fabric upholstery.'},
    {refPath:'static/images/examples/ppt-30.webp',targetPath:'static/images/examples/color-navy-bedding.webp',text:'Change the bedding from charcoal gray to navy blue, keeping its texture unchanged.',generated:true,altRef:'A bed with plain charcoal-gray bedding.',altTarget:'Supplementary edit: the same bed with navy-blue bedding.'}]},
  {id:'material',name:'Material',group:'Intrinsic modification',description:'Change the object’s surface material.',examples:[
    {ref:50,target:49,text:'Change the sofa upholstery from fabric to leather.',paper:true,refPath:'static/images/examples/ppt-material-reference.webp',targetPath:'static/images/examples/ppt-material-target.webp',altRef:'A sofa with fabric upholstery.',altTarget:'The corresponding sofa with leather upholstery.'},
    {refPath:'static/images/examples/ppt-69.webp',targetPath:'static/images/examples/material-gray-leather.webp',text:'Change the gray armchair upholstery from woven fabric to smooth leather, keeping its color unchanged.',generated:true,altRef:'An armchair with gray woven fabric upholstery.',altTarget:'Supplementary edit: the armchair with gray leather upholstery.'},
    {refPath:'static/images/examples/ppt-68.webp',targetPath:'static/images/examples/material-brown-linen.webp',text:'Change the brown armchair upholstery from leather to coarse woven linen, keeping its color unchanged.',generated:true,altRef:'An armchair with brown leather upholstery.',altTarget:'Supplementary edit: the armchair with matte brown woven linen upholstery.'},
    {refPath:'static/images/examples/material-wood-reference.webp',targetPath:'static/images/examples/material-bronze-chair.webp',text:'Change the chair from wood to brushed bronze, preserving its brown color and slatted structure.',generated:true,altRef:'A brown wooden slatted chair.',altTarget:'Supplementary edit: a brown chair with a brushed bronze surface.'}]},
  {id:'pattern',name:'Surface pattern',group:'Intrinsic modification',description:'Change surface markings and patterns.',examples:[
    {ref:73,target:74,text:'Change the bedding from floral to checked.',paper:true,refPath:'static/images/examples/ppt-pattern-reference.webp',targetPath:'static/images/examples/ppt-pattern-target.webp',altRef:'A bed with a floral bedspread.',altTarget:'The corresponding bed with a yellow checked bedspread.'},
    {ref:77,target:78,text:'Change the bedspread from floral to striped.',altRef:'A white bedspread with a subtle floral pattern.',altTarget:'The corresponding bed with a striped white bedspread.'},
    {ref:71,target:72,text:'Change the chair seat from striped to plain, keeping its cream color.',altRef:'A cream chair seat with stripes.',altTarget:'The same cream chair seat without stripes.'},
    {ref:69,target:70,text:'Add vertical stripes to the chair’s backrest.',altRef:'A dark dining chair with a plain backrest.',altTarget:'The chair with vertical stripes on its backrest.'}]},
  {id:'geometry',name:'Part geometry',group:'Intrinsic modification',description:'Change the geometry of a particular object part.',examples:[
    {ref:53,target:54,text:'Change the headboard from curved to rectangular.',paper:true,refPath:'static/images/examples/ppt-geometry-reference.webp',targetPath:'static/images/examples/ppt-geometry-target.webp',altRef:'A bed with a curved wooden headboard.',altTarget:'The corresponding bed with a rectangular headboard.'},
    {ref:57,target:58,text:'Change the wicker chair from a tall backrest to a low backrest.',altRef:'A wicker chair with a tall rounded backrest.',altTarget:'The wicker chair with a shorter backrest.'},
    {ref:63,target:64,text:'Change the blue chair from a tall backrest to a low rounded backrest.',altRef:'A blue armchair with a tall backrest.',altTarget:'The blue armchair with a low rounded backrest.'},
    {refPath:'static/images/examples/ppt-82.webp',targetPath:'static/images/examples/geometry-square-arms.webp',text:'Change the sofa armrests from rounded to rectangular, keeping the upholstery unchanged.',generated:true,altRef:'A brown sofa with rounded armrests.',altTarget:'Supplementary edit: the sofa with rectangular armrests.'}]},
  {id:'state',name:'Target state',group:'Intrinsic modification',description:'Change the current state of the target object.',examples:[
    {ref:79,target:80,text:'Change the toilet lid from closed to open.',paper:true,refPath:'static/images/examples/ppt-state-reference.webp',targetPath:'static/images/examples/ppt-state-target.webp',altRef:'A toilet with its lid closed.',altTarget:'The corresponding toilet with its lid open.'},
    {ref:87,target:88,text:'Turn the television from off to on.',altRef:'A television with a dark screen.',altTarget:'The television displaying an image.'},
    {ref:81,target:82,text:'Turn the tablet screen from off to on.',altRef:'A tablet with a dark screen.',altTarget:'The tablet with an illuminated screen.'},
    {ref:85,target:86,text:'Turn the computer monitor from off to on.',altRef:'A computer monitor with a dark screen.',altTarget:'The computer monitor with an illuminated screen.'}]},
  {id:'component',name:'Component configuration',group:'Relational modification',description:'Change a component associated with the target.',examples:[
    {ref:23,target:24,text:'Add a patterned cushion to the chair.',paper:true,refPath:'static/images/examples/ppt-component-reference.webp',targetPath:'static/images/examples/ppt-component-target.webp',altRef:'A dark armchair without a cushion.',altTarget:'The same armchair with a patterned cushion.'},
    {ref:33,target:34,text:'Add a pink cushion to the sofa.',altRef:'A light sofa without a pink cushion.',altTarget:'The sofa with a pink cushion on its left side.'},
    {ref:27,target:28,text:'Remove the patterned cushion from the red sofa.',altRef:'A red sofa with a patterned cushion.',altTarget:'The red sofa without the patterned cushion.'},
    {ref:29,target:30,text:'Add a green headrest to the office chair.',altRef:'An office chair without a green headrest.',altTarget:'The office chair with a green headrest.'}]},
  {id:'context',name:'Context relation',group:'Relational modification',description:'Change a spatial relationship around the target.',examples:[
    {ref:37,target:38,text:'Move the toy truck to the left of the chair.',paper:true,refPath:'static/images/examples/ppt-context-reference.webp',targetPath:'static/images/examples/ppt-context-target.webp',altRef:'A toy truck to the right of a wooden chair.',altTarget:'The toy truck to the left of the chair.'},
    {ref:41,target:42,text:'Move the wooden table from in front of the sofa to its right.',altRef:'A wooden coffee table in front of a dark sofa.',altTarget:'The wooden table beside the sofa on the right.'},
    {ref:39,target:40,text:'Move the round side table from the chair’s right to its left.',altRef:'A round wooden table to the right of a red chair.',altTarget:'The round table to the left of the red chair.'},
    {ref:45,target:46,text:'Move the round side table from the armchair’s left to its right.',altRef:'A side table to the left of a white armchair.',altTarget:'The table to the right of the white armchair.'}]}
];

// Episode counts from the dataset statistics in the supplied manuscript.
const AGNAV_STATISTICS = {
  total: 6876628,
  objects: [
    {name:'Chair',icon:'chair',count:3605716},
    {name:'Sofa',icon:'sofa',count:529781},
    {name:'Plant',icon:'plant',count:1015619},
    {name:'Bed',icon:'bed',count:699927},
    {name:'Toilet',icon:'toilet',count:427332},
    {name:'TV',icon:'tv',count:598253}
  ],
  modifications: [
    {id:'color',name:'Color',count:1603298,color:'#537da7'},
    {id:'material',name:'Material',count:1132351,color:'#c69360'},
    {id:'pattern',name:'Surface pattern',count:1137243,color:'#8c83af'},
    {id:'geometry',name:'Part geometry',count:892254,color:'#5894a3'},
    {id:'state',name:'Target state',count:678764,color:'#6b9b81'},
    {id:'component',name:'Component configuration',count:801873,color:'#ba7f88'},
    {id:'context',name:'Context relation',count:630845,color:'#a79d68'}
  ]
};
