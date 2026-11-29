/* K.Tagged Photography Studio: your content lives here. Edit this file to change prices, photos, email and links. */
/* ============ EDIT THIS SECTION ============
   PHOTOS: put image files in the images/ folder, then add a line like
   {album:'headshots', title:'Spring headshot', note:'85mm f/1.4', src:'images/spring-1.jpg', featured:1}
   (featured:1 shows the photo in the home page slideshow). The photos below are stock placeholders. */
const EMAIL='hello@example.com';
const FORM_ENDPOINT=''; // paste a Formspree URL here to receive requests by email
const INSTAGRAM='';  // e.g. 'https://instagram.com/yourhandle' (link is hidden while empty)
const ABOUT_PHOTO=''; // e.g. 'images/about.jpg' (portrait, about 1000x1250)
const PACKAGES=[
 {id:'headshots',name:'Headshots',price:50,time:'30 min',inc:'8 retouched photos',blurb:'LinkedIn, residency applications and team profiles.'},
 {id:'portraits',name:'Portraits',price:80,time:'45 min',inc:'12 retouched photos',blurb:'Individuals, couples and families on location.'},
 {id:'groups',name:'Groups',price:100,time:'45 min',inc:'Up to 6 people, 15 photos',blurb:'Teams, clubs and gatherings, posed and candid.'},
 {id:'events',name:'Events',price:75,unit:'/hr',time:'Hourly',inc:'Full edited gallery',blurb:'Galas, panels, performances and athletics.'},
 {id:'graduation',name:'Graduation',price:90,time:'45 min',inc:'12 retouched photos',blurb:'Cap-and-gown portraits and group celebrations.'}];
const U=id=>`https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1000&q=80`;
const PHOTOS=[
 {album:'graduation',title:'Locust Walk Commencement',note:'50mm f/1.2',src:U('1541339907198'),featured:1},
 {album:'headshots',title:'Executive Portrait',note:'85mm f/1.4',src:U('1507003211169'),featured:1},
 {album:'events',title:'Gala Evening',note:'24-70mm f/2.8',src:U('1511578314322'),featured:1},
 {album:'portraits',title:'Golden Hour Portrait',note:'85mm f/1.4',src:U('1534528741775'),featured:1},
 {album:'graduation',title:'Spring Graduates',note:'35mm f/1.4',src:U('1523050854058')},
 {album:'headshots',title:'Corporate Headshot',note:'85mm f/1.8',src:U('1573496359142')},
 {album:'events',title:'Track Invitational',note:'70-200mm f/2.8',src:U('1461896836934')},
 {album:'groups',title:'Senior Class Group',note:'35mm f/1.4',src:U('1517486808906')},
 {album:'events',title:'Symphony Night',note:'50mm f/1.2',src:U('1501281668745')}];
/* ============ END EDIT SECTION ============ */
