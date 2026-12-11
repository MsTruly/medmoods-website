import { ImageResponse } from "next/og";
export const alt = "MedMoods — Real Experiences. Real People.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default function Image() {
  return new ImageResponse(<div style={{display:"flex",width:"100%",height:"100%",background:"#123D3B",color:"white",padding:"72px",flexDirection:"column",justifyContent:"center",position:"relative"}}>
    <div style={{display:"flex",position:"absolute",right:-110,top:-160,width:560,height:560,border:"70px solid #245C56",borderRadius:"50%"}}/>
    <div style={{display:"flex",fontSize:35,fontWeight:700,color:"#A6DBD0"}}>MedMoods</div>
    <div style={{display:"flex",fontSize:76,fontWeight:700,letterSpacing:-3,maxWidth:940,lineHeight:1.05,marginTop:28}}>Your medication experience matters.</div>
    <div style={{display:"flex",fontSize:36,marginTop:32,color:"#D6EAE6"}}>Real Experiences. Real People.</div>
    <div style={{display:"flex",fontSize:25,marginTop:45,color:"#A6DBD0"}}>Available on web and Android · medmoods.com</div>
  </div>,size);
}
