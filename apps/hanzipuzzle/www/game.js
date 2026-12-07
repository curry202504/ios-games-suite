(()=>{var __defProp=Object.defineProperty,__defProps=Object.defineProperties;var __getOwnPropDescs=Object.getOwnPropertyDescriptors;var __getOwnPropSymbols=Object.getOwnPropertySymbols;var __hasOwnProp=Object.prototype.hasOwnProperty,__propIsEnum=Object.prototype.propertyIsEnumerable;var __defNormalProp=(obj2,key,value)=>key in obj2?__defProp(obj2,key,{enumerable:!0,configurable:!0,writable:!0,value}):obj2[key]=value,__spreadValues=(a,b)=>{for(var prop in b||(b={}))__hasOwnProp.call(b,prop)&&__defNormalProp(a,prop,b[prop]);if(__getOwnPropSymbols)for(var prop of __getOwnPropSymbols(b))__propIsEnum.call(b,prop)&&__defNormalProp(a,prop,b[prop]);return a},__spreadProps=(a,b)=>__defProps(a,__getOwnPropDescs(b));var define_CONFIG_default={name:"\u62FC\u4E86\u4E2A\u5B57",slogan:"\u504F\u65C1\u51D1\u4E00\u51D1\uFF0C\u62FC\u51FA\u4E00\u4E2A\u5B57",version:"1.0.0",copyrightNo:"",copyrightOwner:"",wechat:{appid:"",rewardedAdId:"",interstitialAdId:"",bannerAdId:""},douyin:{appid:"",rewardedAdId:"",interstitialAdId:"",bannerAdId:""},shareTopics:["\u62FC\u4E86\u4E2A\u5B57","\u9EBB\u5C06\u6D88\u6D88\u4E50","\u89E3\u538B\u5C0F\u6E38\u620F"]};var SAVE_KEY="plgz_save_v1",PROPS=["hint","undo","shuffle"];function defaultSave(){return{v:1,level:1,props:{hint:2,undo:2,shuffle:1},chars:{},daily:{date:"",won:!1,streak:0},gift:{login:"",sidebar:""},free:{date:"",count:0},tries:{key:"",n:0},settings:{sfx:!0,vibrate:!0},stats:{wins:0,games:0}}}function num(v,def,min){return typeof v!="number"||!isFinite(v)?def:Math.max(min,Math.floor(v))}function bool(v,def){return typeof v=="boolean"?v:def}function str(v,def){return typeof v=="string"?v:def}function obj(v){return v&&typeof v=="object"&&!Array.isArray(v)?v:{}}function parseSave(raw){let d=defaultSave(),o;try{o=JSON.parse(raw)}catch(e){return d}if(!o||typeof o!="object"||Array.isArray(o))return d;d.level=num(o.level,d.level,1);let props=obj(o.props);for(let k of PROPS)d.props[k]=num(props[k],d.props[k],0);let chars=obj(o.chars);for(let k of Object.keys(chars)){let v=chars[k];Array.from(k).length===1&&typeof v=="number"&&isFinite(v)&&v>=1&&(d.chars[k]=Math.floor(v))}let daily=obj(o.daily);d.daily.date=str(daily.date,""),d.daily.won=bool(daily.won,!1),d.daily.streak=num(daily.streak,0,0);let gift=obj(o.gift);d.gift.login=str(gift.login,""),d.gift.sidebar=str(gift.sidebar,"");let free=obj(o.free);d.free.date=str(free.date,""),d.free.count=num(free.count,0,0);let tries=obj(o.tries);d.tries.key=str(tries.key,""),d.tries.n=num(tries.n,0,0);let settings=obj(o.settings);for(let k of["sfx","vibrate"])d.settings[k]=bool(settings[k],d.settings[k]);let stats=obj(o.stats);for(let k of["wins","games"])d.stats[k]=num(stats[k],0,0);return d}function serializeSave(save){return JSON.stringify(save)}function pad(n){return n<10?"0"+n:""+n}function dateKey(d){return d.getFullYear()+"-"+pad(d.getMonth()+1)+"-"+pad(d.getDate())}function prevDay(date){let p=date.split("-").map(Number),t=new Date(Date.UTC(p[0],p[1]-1,p[2])-864e5);return t.getUTCFullYear()+"-"+pad(t.getUTCMonth()+1)+"-"+pad(t.getUTCDate())}function useProp(save,name){return save.props[name]>0?(save.props[name]--,!0):!1}function noteAttempt(save,key){return save.tries.key!==key&&(save.tries={key,n:0}),save.tries.n++,save.tries.n}function recordDailyWin(save,date){let d=save.daily;if(d.won&&d.date===date)return{first:!1,streak:d.streak};let streak=d.won&&d.date===prevDay(date)?d.streak+1:1;return save.daily={date,won:!0,streak},{first:!0,streak}}function collectChar(save,c){let first=!(save.chars[c]>0);return save.chars[c]=(save.chars[c]||0)+1,first}function claimGift(save,kind,date){if(save.gift[kind]===date)return!1;for(let k of PROPS)save.props[k]++;return save.gift[kind]=date,!0}function takeFreeGrant(save,date,max=3){return save.free.date!==date&&(save.free.date=date,save.free.count=0),save.free.count>=max?!1:(save.free.count++,!0)}var SaveStore=class{constructor(storage){this.storage=storage;let raw=null;try{raw=storage.get(SAVE_KEY)}catch(e){raw=null}this.data=parseSave(raw)}commit(){try{this.storage.set(SAVE_KEY,serializeSave(this.data))}catch(e){}}};var RNG=class{constructor(seed){this.s=seed>>>0}next(){this.s=this.s+1831565813|0;let t=Math.imul(this.s^this.s>>>15,1|this.s);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}int(n){return Math.floor(this.next()*n)}range(a,b){return a+this.int(b-a+1)}pick(arr){return arr[this.int(arr.length)]}chance(p){return this.next()<p}shuffle(arr){let a=arr.slice();for(let i=a.length-1;i>0;i--){let j=this.int(i+1),t=a[i];a[i]=a[j],a[j]=t}return a}weighted(weights){let sum=0;for(let k in weights)weights[k]>0&&(sum+=weights[k]);let r=this.next()*sum,last;for(let k in weights){let w=weights[k];if(w>0&&(last=k,r-=w,r<0))return k}return last}};function hashString(str2){let h=2166136261;for(let i=0;i<str2.length;i++)h^=str2.charCodeAt(i),h=Math.imul(h,16777619);return h>>>0}var RAW=`
\u6797 l\xEDn \u6728\u6728 \u6811\u6797
\u670B p\xE9ng \u6708\u6708 \u670B\u53CB
\u4ECE c\xF3ng \u4EBA\u4EBA \u8DDF\u4ECE
\u53CC shu\u0101ng \u53C8\u53C8 \u53CC\u624B meme
\u708E y\xE1n \u706B\u706B \u708E\u70ED
\u5415 l\u01DA \u53E3\u53E3 \u5415\u5E03
\u660C ch\u0101ng \u65E5\u65E5 \u660C\u76DB cny
\u591A du\u014D \u5915\u5915 \u5F88\u591A
\u572D gu\u012B \u571F\u571F \u572D\u8868
\u6BD4 b\u01D0 \u5315\u5315 \u6BD4\u8D5B
\u7FBD y\u01D4 \u4E60\u4E60 \u7FBD\u6BDB
\u54E5 g\u0113 \u53EF\u53EF \u54E5\u54E5
\u51FA ch\u016B \u5C71\u5C71 \u51FA\u95E8
\u7AF9 zh\xFA \u4E2A\u4E2A \u7AF9\u5B50
\u4E8C \xE8r \u4E00\u4E00 \u4E00\u4E8C\u4E09
\u8D6B h\xE8 \u8D64\u8D64 \u663E\u8D6B
\u5586 zh\xE9 \u5409\u5409 \u53CC\u5409\u4E3A\u5586 cny
\u56CD x\u01D0 \u559C\u559C \u5927\u7EA2\u56CD\u5B57 cny

\u68EE s\u0113n \u6728\u6728\u6728 \u68EE\u6797
\u54C1 p\u01D0n \u53E3\u53E3\u53E3 \u54C1\u5C1D
\u6676 j\u012Bng \u65E5\u65E5\u65E5 \u6C34\u6676
\u4F17 zh\xF2ng \u4EBA\u4EBA\u4EBA \u89C2\u4F17
\u946B x\u012Bn \u91D1\u91D1\u91D1 \u4E09\u91D1\u4E3A\u946B cny
\u6DFC mi\u01CEo \u6C34\u6C34\u6C34 \u4E09\u6C34\u4E3A\u6DFC
\u7131 y\xE0n \u706B\u706B\u706B \u4E09\u706B\u4E3A\u7131
\u579A y\xE1o \u571F\u571F\u571F \u4E09\u571F\u4E3A\u579A
\u78CA l\u011Bi \u77F3\u77F3\u77F3 \u5149\u660E\u78CA\u843D
\u7287 b\u0113n \u725B\u725B\u725B \u4E09\u725B\u4E3A\u7287 animal meme
\u9A89 bi\u0101o \u9A6C\u9A6C\u9A6C \u4E09\u9A6C\u4E3A\u9A89 animal meme
\u7FB4 sh\u0101n \u7F8A\u7F8A\u7F8A \u4E09\u7F8A\u4E3A\u7FB4 sheep animal meme
\u730B bi\u0101o \u72AC\u72AC\u72AC \u4E09\u72AC\u4E3A\u730B animal
\u9C7B xi\u0101n \u9C7C\u9C7C\u9C7C \u4E09\u9C7C\u4E3A\u9C7B animal food meme
\u4E09 s\u0101n \u4E00\u4E00\u4E00 \u4E00\u4E8C\u4E09
\u53D2 ru\xF2 \u53C8\u53C8\u53C8 \u53C8\u53CC\u53D2\u53D5 meme
\u53D5 zhu\xF3 \u53C8\u53C8\u53C8\u53C8 \u53C8\u53CC\u53D2\u53D5 meme

\u660E m\xEDng \u65E5\u6708 \u660E\u5929
\u597D h\u01CEo \u5973\u5B50 \u4F60\u597D
\u5C16 ji\u0101n \u5C0F\u5927 \u7B14\u5C16 meme
\u5C18 ch\xE9n \u5C0F\u571F \u7070\u5C18 meme
\u7537 n\xE1n \u7530\u529B \u7537\u751F
\u7F8E m\u011Bi \u7F8A\u5927 \u7F8E\u4E3D sheep
\u9C9C xi\u0101n \u9C7C\u7F8A \u65B0\u9C9C sheep food
\u5CA9 y\xE1n \u5C71\u77F3 \u5CA9\u77F3
\u6CC9 qu\xE1n \u767D\u6C34 \u6CC9\u6C34
\u5206 f\u0113n \u516B\u5200 \u5206\u5F00
\u9999 xi\u0101ng \u79BE\u65E5 \u9999\u5473 food
\u79CB qi\u016B \u79BE\u706B \u79CB\u5929
\u548C h\xE9 \u79BE\u53E3 \u548C\u5E73 cny
\u52A0 ji\u0101 \u529B\u53E3 \u52A0\u6CB9
\u5409 j\xED \u58EB\u53E3 \u5409\u7965 cny
\u53E4 g\u01D4 \u5341\u53E3 \u53E4\u4EE3
\u65E9 z\u01CEo \u65E5\u5341 \u65E9\u4E0A
\u65E6 d\xE0n \u65E5\u4E00 \u5143\u65E6 cny
\u5929 ti\u0101n \u4E00\u5927 \u4ECA\u5929
\u592B f\u016B \u4E8C\u4EBA \u4E08\u592B
\u5168 qu\xE1n \u4EBA\u738B \u5168\u90E8
\u4F1A hu\xEC \u4EBA\u4E91 \u5F00\u4F1A
\u601D s\u012B \u7530\u5FC3 \u601D\u8003
\u5FD8 w\xE0ng \u4EA1\u5FC3 \u5FD8\u8BB0
\u606F x\u012B \u81EA\u5FC3 \u4F11\u606F
\u5FE0 zh\u014Dng \u4E2D\u5FC3 \u5FE0\u5FC3
\u5FD7 zh\xEC \u58EB\u5FC3 \u5FD7\u6C14
\u674E l\u01D0 \u6728\u5B50 \u674E\u5B50 food
\u674F x\xECng \u6728\u53E3 \u674F\u82B1
\u679C gu\u01D2 \u7530\u6728 \u6C34\u679C food
\u76F8 xi\u0101ng \u6728\u76EE \u76F8\u4FE1
\u6B6A w\u0101i \u4E0D\u6B63 \u6B6A\u659C meme
\u752D b\xE9ng \u4E0D\u7528 \u752D\u7BA1 meme
\u5361 k\u01CE \u4E0A\u4E0B \u5361\u7247 meme
\u5B59 s\u016Bn \u5B50\u5C0F \u5B59\u5B50
\u6CF5 b\xE8ng \u77F3\u6C34 \u6C34\u6CF5
\u5C81 su\xEC \u5C71\u5915 \u5C81\u6708 cny
\u540D m\xEDng \u5915\u53E3 \u540D\u5B57
\u77E5 zh\u012B \u77E2\u53E3 \u77E5\u9053
\u5982 r\xFA \u5973\u53E3 \u5982\u679C
\u544A g\xE0o \u725B\u53E3 \u544A\u8BC9
\u53EC zh\xE0o \u5200\u53E3 \u53EC\u5F00
\u5458 yu\xE1n \u53E3\u8D1D \u961F\u5458
\u9E23 m\xEDng \u53E3\u9E1F \u9E1F\u9E23 animal
\u5410 t\u01D4 \u53E3\u571F \u5410\u6C14
\u53EA zh\u01D0 \u53E3\u516B \u53EA\u6709
\u95EE w\xE8n \u95E8\u53E3 \u95EE\u9898
\u95F4 ji\u0101n \u95E8\u65E5 \u65F6\u95F4
\u95EA sh\u01CEn \u95E8\u4EBA \u95EA\u7535
\u95F7 m\xE8n \u95E8\u5FC3 \u95F7\u70ED
\u95F2 xi\xE1n \u95E8\u6728 \u7A7A\u95F2
\u95F9 n\xE0o \u95E8\u5E02 \u70ED\u95F9 cny
\u95FB w\xE9n \u95E8\u8033 \u65B0\u95FB
\u95EF chu\u01CEng \u95E8\u9A6C \u95EF\u5173 meme
\u95ED b\xEC \u95E8\u624D \u5173\u95ED
\u9605 yu\xE8 \u95E8\u5151 \u9605\u8BFB
\u65F6 sh\xED \u65E5\u5BF8 \u65F6\u95F4
\u661F x\u012Bng \u65E5\u751F \u661F\u661F
\u97F3 y\u012Bn \u7ACB\u65E5 \u58F0\u97F3
\u65FA w\xE0ng \u65E5\u738B \u5174\u65FA cny
\u6674 q\xEDng \u65E5\u9752 \u6674\u5929
\u6697 \xE0n \u65E5\u97F3 \u9ED1\u6697
\u665A w\u01CEn \u65E5\u514D \u665A\u4E0A
\u6628 zu\xF3 \u65E5\u4E4D \u6628\u5929
\u6620 y\xECng \u65E5\u592E \u653E\u6620
\u6652 sh\xE0i \u65E5\u897F \u6652\u592A\u9633
\u9C81 l\u01D4 \u9C7C\u65E5 \u9C81\u73ED
\u6751 c\u016Bn \u6728\u5BF8 \u6751\u5E84
\u5BF9 du\xEC \u53C8\u5BF8 \u5BF9\u9519
\u5BFA s\xEC \u571F\u5BF8 \u5BFA\u5E99
\u593A du\xF3 \u5927\u5BF8 \u593A\u53D6
\u5C04 sh\xE8 \u8EAB\u5BF8 \u5C04\u7BAD
\u529F g\u014Dng \u5DE5\u529B \u6210\u529F cny
\u52A8 d\xF2ng \u4E91\u529B \u8FD0\u52A8
\u652F zh\u012B \u5341\u53C8 \u652F\u6301
\u89C2 gu\u0101n \u53C8\u89C1 \u89C2\u770B
\u9E21 j\u012B \u53C8\u9E1F \u516C\u9E21 animal food
\u6B22 hu\u0101n \u53C8\u6B20 \u6B22\u4E50 cny
\u53D6 q\u01D4 \u8033\u53C8 \u53D6\u5F97
\u5947 q\xED \u5927\u53EF \u5947\u602A
\u5938 ku\u0101 \u5927\u4E8F \u5938\u5956
\u594B f\xE8n \u5927\u7530 \u594B\u6597
\u7C7B l\xE8i \u7C73\u5927 \u4EBA\u7C7B
\u7687 hu\xE1ng \u767D\u738B \u7687\u5E1D
\u767E b\u01CEi \u4E00\u767D \u4E00\u767E
\u672C b\u011Bn \u6728\u4E00 \u4E66\u672C
\u706D mi\xE8 \u4E00\u706B \u706D\u706B
\u7AD9 zh\xE0n \u7ACB\u5360 \u8F66\u7AD9
\u7AE0 zh\u0101ng \u7ACB\u65E9 \u6587\u7AE0
\u7AE5 t\xF3ng \u7ACB\u91CC \u513F\u7AE5
\u4EB2 q\u012Bn \u7ACB\u6728 \u4EB2\u4EBA cny
\u5999 mi\xE0o \u5973\u5C11 \u5947\u5999
\u59D3 x\xECng \u5973\u751F \u59D3\u540D
\u5988 m\u0101 \u5973\u9A6C \u5988\u5988
\u59CB sh\u01D0 \u5973\u53F0 \u5F00\u59CB
\u59D0 ji\u011B \u5973\u4E14 \u59D0\u59D0
\u59B9 m\xE8i \u5973\u672A \u59B9\u59B9
\u5979 t\u0101 \u5973\u4E5F \u5979\u4EEC
\u5976 n\u01CEi \u5973\u4E43 \u725B\u5976 food
\u59D1 g\u016B \u5973\u53E4 \u59D1\u59D1
\u5A18 ni\xE1ng \u5973\u826F \u59D1\u5A18
\u8981 y\xE0o \u897F\u5973 \u91CD\u8981
\u5A5A h\u016Bn \u5973\u660F \u7ED3\u5A5A cny
\u59D4 w\u011Bi \u79BE\u5973 \u59D4\u5458
\u5B63 j\xEC \u79BE\u5B50 \u5B63\u8282
\u79CD zh\u01D2ng \u79BE\u4E2D \u79CD\u5B50
\u79D2 mi\u01CEo \u79BE\u5C11 \u4E00\u79D2
\u79C0 xi\xF9 \u79BE\u4E43 \u4F18\u79C0
\u79D1 k\u0113 \u79BE\u6597 \u79D1\u5B66
\u80D6 p\xE0ng \u6708\u534A \u80D6\u5B50
\u809A d\xF9 \u6708\u571F \u809A\u5B50
\u80C6 d\u01CEn \u6708\u65E6 \u80C6\u5B50
\u80CC b\xE8i \u5317\u6708 \u80CC\u540E
\u80E1 h\xFA \u53E4\u6708 \u80E1\u5B50
\u80C3 w\xE8i \u7530\u6708 \u80A0\u80C3
\u671F q\u012B \u5176\u6708 \u65E5\u671F
\u80A5 f\xE9i \u6708\u5DF4 \u80A5\u80D6
\u809D g\u0101n \u6708\u5E72 \u5FC3\u809D
\u5730 d\xEC \u571F\u4E5F \u571F\u5730
\u57CE ch\xE9ng \u571F\u6210 \u57CE\u5E02
\u574F hu\xE0i \u571F\u4E0D \u574F\u4EBA
\u5761 p\u014D \u571F\u76AE \u5C71\u5761
\u5806 du\u012B \u571F\u96B9 \u4E00\u5806
\u73B0 xi\xE0n \u738B\u89C1 \u73B0\u5728
\u7403 qi\xFA \u738B\u6C42 \u8DB3\u7403
\u73A9 w\xE1n \u738B\u5143 \u73A9\u800D
\u7406 l\u01D0 \u738B\u91CC \u9053\u7406
\u773C y\u01CEn \u76EE\u826E \u773C\u775B
\u7761 shu\xEC \u76EE\u5782 \u7761\u89C9
\u76EF d\u012Bng \u76EE\u4E01 \u76EF\u4F4F
\u76F2 m\xE1ng \u4EA1\u76EE \u76F2\u4EBA
\u7701 sh\u011Bng \u5C11\u76EE \u8282\u7701
\u770B k\xE0n \u624B\u76EE \u770B\u89C1
\u706F d\u0113ng \u706B\u4E01 \u7535\u706F cny
\u7092 ch\u01CEo \u706B\u5C11 \u7092\u83DC food
\u707F c\xE0n \u706B\u5C71 \u707F\u70C2
\u70AE p\xE0o \u706B\u5305 \u97AD\u70AE cny
\u70E6 f\xE1n \u706B\u9875 \u9EBB\u70E6
\u7076 z\xE0o \u706B\u571F \u7076\u53F0
\u7089 l\xFA \u706B\u6237 \u706B\u7089
\u70DF y\u0101n \u706B\u56E0 \u70DF\u82B1 cny
\u7897 w\u01CEn \u77F3\u5B9B \u996D\u7897 food
\u7834 p\xF2 \u77F3\u76AE \u6253\u7834
\u7801 m\u01CE \u77F3\u9A6C \u53F7\u7801
\u7814 y\xE1n \u77F3\u5F00 \u7814\u7A76
\u7802 sh\u0101 \u77F3\u5C11 \u7802\u77F3
\u786C y\xECng \u77F3\u66F4 \u575A\u786C
\u786E qu\xE8 \u77F3\u89D2 \u6B63\u786E
\u8DD1 p\u01CEo \u8DB3\u5305 \u8DD1\u6B65
\u8DF3 ti\xE0o \u8DB3\u5146 \u8DF3\u821E
\u8DEF l\xF9 \u8DB3\u5404 \u9053\u8DEF
\u8DDF g\u0113n \u8DB3\u826E \u8DDF\u968F
\u8E22 t\u012B \u8DB3\u6613 \u8E22\u7403
\u867E xi\u0101 \u866B\u4E0B \u5927\u867E animal food
\u8682 m\u01CE \u866B\u9A6C \u8682\u8681 animal
\u8681 y\u01D0 \u866B\u4E49 \u8682\u8681 animal
\u86D9 w\u0101 \u866B\u572D \u9752\u86D9 animal
\u86C7 sh\xE9 \u866B\u5B83 \u5C0F\u86C7 animal
\u868A w\xE9n \u866B\u6587 \u868A\u5B50 animal
\u8679 h\xF3ng \u866B\u5DE5 \u5F69\u8679
\u9CA4 l\u01D0 \u9C7C\u91CC \u9CA4\u9C7C animal cny
\u9A74 l\u01D8 \u9A6C\u6237 \u6BDB\u9A74 animal
\u9A91 q\xED \u9A6C\u5947 \u9A91\u9A6C
\u9E2D y\u0101 \u7532\u9E1F \u9E2D\u5B50 animal food
\u9E45 \xE9 \u6211\u9E1F \u767D\u9E45 animal
\u7FA4 q\xFAn \u541B\u7F8A \u7F8A\u7FA4 sheep
\u7279 t\xE8 \u725B\u5BFA \u7279\u522B
\u7269 w\xF9 \u725B\u52FF \u52A8\u7269
\u7B11 xi\xE0o \u7AF9\u592D \u5FAE\u7B11 cny
\u7B14 b\u01D0 \u7AF9\u6BDB \u94C5\u7B14
\u7B49 d\u011Bng \u7AF9\u5BFA \u7B49\u5F85
\u7B54 d\xE1 \u7AF9\u5408 \u56DE\u7B54
\u7BA1 gu\u01CEn \u7AF9\u5B98 \u7BA1\u7406
\u7C89 f\u011Bn \u7C73\u5206 \u7C89\u8272 food
\u6599 li\xE0o \u7C73\u6597 \u996E\u6599 food
\u7C92 l\xEC \u7C73\u7ACB \u7C73\u7C92 food
\u7C97 c\u016B \u7C73\u4E14 \u7C97\u5FC3
\u7CBE j\u012Bng \u7C73\u9752 \u7CBE\u5F69
\u7CD6 t\xE1ng \u7C73\u5510 \u7CD6\u679C food cny
\u8F6E l\xFAn \u8F66\u4ED1 \u8F66\u8F6E
\u8F6C zhu\u01CEn \u8F66\u4E13 \u8F6C\u52A8
\u8F6F ru\u01CEn \u8F66\u6B20 \u67D4\u8F6F
\u8D22 c\xE1i \u8D1D\u624D \u53D1\u8D22 cny
\u8D34 ti\u0113 \u8D1D\u5360 \u8D34\u6625\u8054 cny
\u8D2D g\xF2u \u8D1D\u52FE \u8D2D\u7269
\u89C4 gu\u012B \u592B\u89C1 \u89C4\u5219
\u9876 d\u01D0ng \u4E01\u9875 \u5C71\u9876
\u987A sh\xF9n \u5DDD\u9875 \u987A\u5229 cny
\u9886 l\u01D0ng \u4EE4\u9875 \u5E26\u9886
\u9898 t\xED \u662F\u9875 \u9898\u76EE
\u9897 k\u0113 \u679C\u9875 \u4E00\u9897
\u52A9 zh\xF9 \u4E14\u529B \u5E2E\u52A9
\u5BFC d\u01CEo \u5DF3\u5BF8 \u5BFC\u6E38
\u514B k\xE8 \u53E4\u513F \u514B\u670D
\u534F xi\xE9 \u5341\u529E \u534F\u52A9
\u6B4C g\u0113 \u54E5\u6B20 \u5531\u6B4C
\u5C01 f\u0113ng \u572D\u5BF8 \u4FE1\u5C01 cny
\u5531 ch\xE0ng \u53E3\u660C \u5531\u6B4C
\u542C t\u012Bng \u53E3\u65A4 \u542C\u8BF4
\u5403 ch\u012B \u53E3\u4E5E \u5403\u996D food
\u5473 w\xE8i \u53E3\u672A \u5473\u9053 food
\u547C h\u016B \u53E3\u4E4E \u547C\u5438
\u5439 chu\u012B \u53E3\u6B20 \u5439\u98CE
\u54AC y\u01CEo \u53E3\u4EA4 \u54AC\u4EBA
\u54C8 h\u0101 \u53E3\u5408 \u54C8\u54C8 meme
\u54CD xi\u01CEng \u53E3\u5411 \u54CD\u4EAE
\u5417 ma \u53E3\u9A6C \u597D\u5417 neutral
\u5427 ba \u53E3\u5DF4 \u597D\u5427 neutral
\u5440 ya \u53E3\u7259 \u54CE\u5440 neutral
\u7684 de \u767D\u52FA \u6211\u7684 neutral
\u96C0 qu\xE8 \u5C0F\u96B9 \u9EBB\u96C0 animal
\u6821 xi\xE0o \u6728\u4EA4 \u5B66\u6821
\u679D zh\u012B \u6728\u652F \u6811\u679D
\u677E s\u014Dng \u6728\u516C \u677E\u6811
\u676F b\u0113i \u6728\u4E0D \u676F\u5B50
\u677F b\u01CEn \u6728\u53CD \u9ED1\u677F
\u673A j\u012B \u6728\u51E0 \u624B\u673A
\u6750 c\xE1i \u6728\u624D \u6728\u6750
\u67F1 zh\xF9 \u6728\u4E3B \u67F1\u5B50
\u6843 t\xE1o \u6728\u5146 \u6843\u82B1 food cny
\u68CB q\xED \u6728\u5176 \u4E0B\u68CB
\u6842 gu\xEC \u6728\u572D \u6842\u82B1
\u67AF k\u016B \u6728\u53E4 \u67AF\u6728
\u683C g\xE9 \u6728\u5404 \u683C\u5B50
\u6837 y\xE0ng \u6728\u7F8A \u6837\u5B50 sheep
\u6885 m\xE9i \u6728\u6BCF \u6885\u82B1 cny
\u67CF b\u01CEi \u6728\u767D \u677E\u67CF
\u675C d\xF9 \u6728\u571F \u675C\u7EDD
\u754C ji\xE8 \u7530\u4ECB \u4E16\u754C
\u96F7 l\xE9i \u96E8\u7530 \u6253\u96F7
\u96F6 l\xEDng \u96E8\u4EE4 \u96F6\u98DF food
\u9700 x\u016B \u96E8\u800C \u9700\u8981
\u5CAD l\u01D0ng \u5C71\u4EE4 \u5C71\u5CAD
\u5FF5 ni\xE0n \u4ECA\u5FC3 \u60F3\u5FF5
\u5FCD r\u011Bn \u5203\u5FC3 \u5FCD\u8010
\u611F g\u01CEn \u54B8\u5FC3 \u611F\u8C22
\u604B li\xE0n \u4EA6\u5FC3 \u604B\u7231
\u6001 t\xE0i \u592A\u5FC3 \u6001\u5EA6
\u623F f\xE1ng \u6237\u65B9 \u623F\u5B50

\u6D77 h\u01CEi \u6C35\u6BCF \u5927\u6D77
\u6C5F ji\u0101ng \u6C35\u5DE5 \u957F\u6C5F
\u6CB3 h\xE9 \u6C35\u53EF \u6CB3\u6C34
\u6E05 q\u012Bng \u6C35\u9752 \u6E05\u6C34
\u6D0B y\xE1ng \u6C35\u7F8A \u6D77\u6D0B sheep
\u6C49 h\xE0n \u6C35\u53C8 \u6C49\u5B57 meme
\u6C99 sh\u0101 \u6C35\u5C11 \u6C99\u5B50
\u6CB9 y\xF3u \u6C35\u7531 \u52A0\u6CB9 food
\u6C60 ch\xED \u6C35\u4E5F \u6C34\u6C60
\u6C57 h\xE0n \u6C35\u5E72 \u6C57\u6C34
\u6C41 zh\u012B \u6C35\u5341 \u679C\u6C41 food
\u6CEA l\xE8i \u6C35\u76EE \u773C\u6CEA
\u6CD5 f\u01CE \u6C35\u53BB \u529E\u6CD5
\u6D3B hu\xF3 \u6C35\u820C \u751F\u6D3B
\u6D17 x\u01D0 \u6C35\u5148 \u6D17\u624B
\u9152 ji\u01D4 \u6C35\u9149 \u7F8E\u9152 food cny
\u6CE1 p\xE0o \u6C35\u5305 \u6CE1\u6CE1
\u6CE2 b\u014D \u6C35\u76AE \u6CE2\u6D6A
\u6CE8 zh\xF9 \u6C35\u4E3B \u6CE8\u610F
\u6D1E d\xF2ng \u6C35\u540C \u5C71\u6D1E
\u6E14 y\xFA \u6C35\u9C7C \u6E14\u592B
\u6C6A w\u0101ng \u6C35\u738B \u6C6A\u6C6A
\u6C90 m\xF9 \u6C35\u6728 \u6C90\u6D74
\u6D6A l\xE0ng \u6C35\u826F \u6D6A\u82B1

\u4F60 n\u01D0 \u4EBB\u5C14 \u4F60\u597D
\u4ED6 t\u0101 \u4EBB\u4E5F \u4ED6\u4EEC
\u4EEC men \u4EBB\u95E8 \u6211\u4EEC neutral
\u4F11 xi\u016B \u4EBB\u6728 \u4F11\u606F
\u4F53 t\u01D0 \u4EBB\u672C \u8EAB\u4F53
\u4F4D w\xE8i \u4EBB\u7ACB \u5EA7\u4F4D
\u4F4F zh\xF9 \u4EBB\u4E3B \u5C45\u4F4F
\u4FE1 x\xECn \u4EBB\u8A00 \u76F8\u4FE1
\u4EC0 sh\xE9n \u4EBB\u5341 \u4EC0\u4E48
\u5316 hu\xE0 \u4EBB\u5315 \u53D8\u5316
\u4F19 hu\u01D2 \u4EBB\u706B \u4F19\u4F34
\u4ED9 xi\u0101n \u4EBB\u5C71 \u795E\u4ED9
\u4EC1 r\xE9n \u4EBB\u4E8C \u4EC1\u7231
\u4F46 d\xE0n \u4EBB\u65E6 \u4F46\u662F
\u4EF6 ji\xE0n \u4EBB\u725B \u4E00\u4EF6
\u4F34 b\xE0n \u4EBB\u534A \u540C\u4F34
\u4F55 h\xE9 \u4EBB\u53EF \u5982\u4F55
\u4F2F b\xF3 \u4EBB\u767D \u4F2F\u4F2F
\u4F73 ji\u0101 \u4EBB\u572D \u4F73\u8282 cny
\u4FDD b\u01CEo \u4EBB\u5446 \u4FDD\u62A4
\u503C zh\xED \u4EBB\u76F4 \u4EF7\u503C
\u4F5C zu\xF2 \u4EBB\u4E4D \u4F5C\u4E1A
\u4EE3 d\xE0i \u4EBB\u5F0B \u65F6\u4EE3
\u4ED8 f\xF9 \u4EBB\u5BF8 \u4ED8\u94B1

\u8BF4 shu\u014D \u8BA0\u5151 \u8BF4\u8BDD
\u8BDD hu\xE0 \u8BA0\u820C \u7535\u8BDD
\u8BF7 q\u01D0ng \u8BA0\u9752 \u8BF7\u95EE
\u8BA9 r\xE0ng \u8BA0\u4E0A \u8BA9\u5F00
\u8BA4 r\xE8n \u8BA0\u4EBA \u8BA4\u8BC6
\u8BC6 sh\xED \u8BA0\u53EA \u77E5\u8BC6
\u8BB2 ji\u01CEng \u8BA0\u4E95 \u8BB2\u8BDD
\u8BB8 x\u01D4 \u8BA0\u5348 \u8BB8\u591A
\u8BED y\u01D4 \u8BA0\u543E \u8BED\u6587
\u8BA1 j\xEC \u8BA0\u5341 \u8BA1\u7B97
\u8BB0 j\xEC \u8BA0\u5DF1 \u65E5\u8BB0
\u8BA2 d\xECng \u8BA0\u4E01 \u8BA2\u5355
\u8BBF f\u01CEng \u8BA0\u65B9 \u8BBF\u95EE
\u8BCD c\xED \u8BA0\u53F8 \u8BCD\u8BED
\u8BD5 sh\xEC \u8BA0\u5F0F \u8003\u8BD5
\u8C01 sh\xE9i \u8BA0\u96B9 \u662F\u8C01
\u8BFE k\xE8 \u8BA0\u679C \u4E0A\u8BFE
\u8BA8 t\u01CEo \u8BA0\u5BF8 \u8BA8\u8BBA
\u8BE6 xi\xE1ng \u8BA0\u7F8A \u8BE6\u7EC6 sheep

\u6253 d\u01CE \u624C\u4E01 \u6253\u7403
\u627E zh\u01CEo \u624C\u6208 \u5BFB\u627E
\u628A b\u01CE \u624C\u5DF4 \u4E00\u628A
\u62CD p\u0101i \u624C\u767D \u62CD\u624B
\u62B1 b\xE0o \u624C\u5305 \u62E5\u62B1
\u62C9 l\u0101 \u624C\u7ACB \u62C9\u624B
\u6263 k\xF2u \u624C\u53E3 \u6263\u5B50
\u625B k\xE1ng \u624C\u5DE5 \u625B\u8D77
\u6280 j\xEC \u624C\u652F \u6280\u672F
\u6284 ch\u0101o \u624C\u5C11 \u6284\u5199
\u62A4 h\xF9 \u624C\u6237 \u4FDD\u62A4
\u62FC p\u012Bn \u624C\u5E76 \u62FC\u5B57 meme
\u63A8 tu\u012B \u624C\u96B9 \u63A8\u8F66
\u6392 p\xE1i \u624C\u975E \u6392\u961F
\u63D0 t\xED \u624C\u662F \u63D0\u9AD8
\u6349 zhu\u014D \u624C\u8DB3 \u6349\u4F4F
\u6254 r\u0113ng \u624C\u4E43 \u6254\u6389
\u62AC t\xE1i \u624C\u53F0 \u62AC\u5934
\u62FE sh\xED \u624C\u5408 \u62FE\u8D77
\u6311 ti\u0101o \u624C\u5146 \u6311\u9009

\u5B57 z\xEC \u5B80\u5B50 \u6C49\u5B57 meme
\u5BB6 ji\u0101 \u5B80\u8C55 \u56DE\u5BB6 cny
\u5B9D b\u01CEo \u5B80\u7389 \u5B9D\u8D1D cny
\u5BA4 sh\xEC \u5B80\u81F3 \u6559\u5BA4
\u5B8C w\xE1n \u5B80\u5143 \u5B8C\u6210
\u5BA2 k\xE8 \u5B80\u5404 \u5BA2\u4EBA cny
\u5B81 n\xEDng \u5B80\u4E01 \u5B89\u5B81
\u5B88 sh\u01D2u \u5B80\u5BF8 \u5B88\u5C81 cny
\u7262 l\xE1o \u5B80\u725B \u7262\u56FA
\u5B83 t\u0101 \u5B80\u5315 \u5B83\u4EEC
\u5B9C y\xED \u5B80\u4E14 \u4FBF\u5B9C
\u7A74 xu\xE9 \u5B80\u516B \u6D1E\u7A74
\u707E z\u0101i \u5B80\u706B \u706B\u707E
\u5B89 \u0101n \u5B80\u5973 \u5E73\u5B89 cny
\u5B8B s\xF2ng \u5B80\u6728 \u5B8B\u671D

\u8349 c\u01CEo \u8279\u65E9 \u5C0F\u8349
\u82B1 hu\u0101 \u8279\u5316 \u82B1\u6735
\u82F1 y\u012Bng \u8279\u592E \u82F1\u96C4
\u82E6 k\u01D4 \u8279\u53E4 \u8F9B\u82E6
\u8282 ji\xE9 \u8279\u5369 \u8282\u65E5 cny
\u82B3 f\u0101ng \u8279\u65B9 \u82B3\u9999
\u82BD y\xE1 \u8279\u7259 \u53D1\u82BD
\u82F9 p\xEDng \u8279\u5E73 \u82F9\u679C food
\u8377 h\xE9 \u8279\u4F55 \u8377\u82B1
\u83DC c\xE0i \u8279\u91C7 \u852C\u83DC food
\u82D7 mi\xE1o \u8279\u7530 \u79BE\u82D7

\u7EA2 h\xF3ng \u7E9F\u5DE5 \u7EA2\u8272 cny
\u7EFF l\u01DC \u7E9F\u5F55 \u7EFF\u8272
\u7ED9 g\u011Bi \u7E9F\u5408 \u9001\u7ED9
\u7EB8 zh\u01D0 \u7E9F\u6C0F \u767D\u7EB8
\u7ED3 ji\xE9 \u7E9F\u5409 \u56E2\u7ED3
\u7EC4 z\u01D4 \u7E9F\u4E14 \u7EC4\u5B57 meme
\u7EA7 j\xED \u7E9F\u53CA \u5E74\u7EA7
\u7EAA j\xEC \u7E9F\u5DF1 \u7EAA\u5FF5
\u7EA6 yu\u0113 \u7E9F\u52FA \u5927\u7EA6
\u7EAF ch\xFAn \u7E9F\u5C6F \u5355\u7EAF
\u7EB1 sh\u0101 \u7E9F\u5C11 \u7A97\u7EB1
\u7EC3 li\xE0n \u7E9F\u4E1C \u7EC3\u4E60
\u7EC8 zh\u014Dng \u7E9F\u51AC \u7EC8\u4E8E
\u7EDD ju\xE9 \u7E9F\u8272 \u7EDD\u5BF9
\u7EE3 xi\xF9 \u7E9F\u79C0 \u523A\u7EE3
\u7EC6 x\xEC \u7E9F\u7530 \u4ED4\u7EC6

\u94B1 qi\xE1n \u9485\u620B \u91D1\u94B1 cny
\u94C1 ti\u011B \u9485\u5931 \u94A2\u94C1
\u949F zh\u014Dng \u9485\u4E2D \u65F6\u949F
\u94F6 y\xEDn \u9485\u826E \u94F6\u884C
\u9489 d\u012Bng \u9485\u4E01 \u9489\u5B50
\u9488 zh\u0113n \u9485\u5341 \u6253\u9488
\u9493 di\xE0o \u9485\u52FA \u9493\u9C7C
\u94C3 l\xEDng \u9485\u4EE4 \u94C3\u58F0
\u9519 cu\xF2 \u9485\u6614 \u9519\u8BEF
\u94A2 g\u0101ng \u9485\u5188 \u94A2\u7B14
\u94DC t\xF3ng \u9485\u540C \u94DC\u94B1
\u94BB zu\u0101n \u9485\u5360 \u94BB\u77F3
\u94A5 y\xE0o \u9485\u6708 \u94A5\u5319

\u996D f\xE0n \u9963\u53CD \u5403\u996D food cny
\u9971 b\u01CEo \u9963\u5305 \u5403\u9971 food
\u997F \xE8 \u9963\u6211 \u9965\u997F food
\u997A ji\u01CEo \u9963\u4EA4 \u997A\u5B50 food cny
\u997C b\u01D0ng \u9963\u5E76 \u6708\u997C food
\u9986 gu\u01CEn \u9963\u5B98 \u996D\u9986 food
\u996E y\u01D0n \u9963\u6B20 \u996E\u6599 food

\u72D7 g\u01D2u \u72AD\u53E5 \u5C0F\u72D7 animal
\u732B m\u0101o \u72AD\u82D7 \u5C0F\u732B animal
\u732A zh\u016B \u72AD\u8005 \u5C0F\u732A animal
\u72FC l\xE1ng \u72AD\u826F \u5927\u7070\u72FC animal
\u731C c\u0101i \u72AD\u9752 \u731C\u8C1C meme
\u72D0 h\xFA \u72AD\u74DC \u72D0\u72F8 animal
\u72EE sh\u012B \u72AD\u5E08 \u72EE\u5B50 animal
\u72EC d\xFA \u72AD\u866B \u72EC\u7ACB
\u72C2 ku\xE1ng \u72AD\u738B \u75AF\u72C2

\u793C l\u01D0 \u793B\u4E5A \u793C\u7269 cny
\u795E sh\xE9n \u793B\u7533 \u795E\u4ED9
\u795D zh\xF9 \u793B\u5144 \u795D\u798F cny
\u7956 z\u01D4 \u793B\u4E14 \u7956\u56FD
\u89C6 sh\xEC \u793B\u89C1 \u7535\u89C6
\u7965 xi\xE1ng \u793B\u7F8A \u5409\u7965 cny sheep
\u793E sh\xE8 \u793B\u571F \u793E\u4F1A
\u521D ch\u016B \u8864\u5200 \u5927\u5E74\u521D\u4E00 cny
\u88AB b\xE8i \u8864\u76AE \u88AB\u5B50
\u8865 b\u01D4 \u8864\u535C \u8865\u5145

\u75BC t\xE9ng \u7592\u51AC \u75BC\u7231
\u75D2 y\u01CEng \u7592\u7F8A \u75D2\u75D2 sheep
\u75AF f\u0113ng \u7592\u98CE \u75AF\u72C2

\u5E97 di\xE0n \u5E7F\u5360 \u5546\u5E97
\u5E93 k\xF9 \u5E7F\u8F66 \u4ED3\u5E93
\u5E8A chu\xE1ng \u5E7F\u6728 \u8D77\u5E8A
\u5E84 zhu\u0101ng \u5E7F\u571F \u6751\u5E84
\u5386 l\xEC \u5382\u529B \u65E5\u5386
\u5385 t\u012Bng \u5382\u4E01 \u5BA2\u5385
\u5389 l\xEC \u5382\u4E07 \u5389\u5BB3 meme
\u5C4B w\u016B \u5C38\u81F3 \u623F\u5C4B
\u5C42 c\xE9ng \u5C38\u4E91 \u697C\u5C42
\u5C3E w\u011Bi \u5C38\u6BDB \u5C3E\u5DF4
\u5C45 j\u016B \u5C38\u53E4 \u5C45\u4F4F

\u8FD9 zh\xE8 \u8FB6\u6587 \u8FD9\u91CC
\u8FC7 gu\xF2 \u8FB6\u5BF8 \u8FC7\u5E74 cny
\u8FD8 h\xE1i \u8FB6\u4E0D \u8FD8\u6709
\u8FDB j\xECn \u8FB6\u4E95 \u524D\u8FDB
\u8FD1 j\xECn \u8FB6\u65A4 \u9644\u8FD1
\u8FDC yu\u01CEn \u8FB6\u5143 \u8FDC\u65B9
\u9001 s\xF2ng \u8FB6\u5173 \u9001\u793C cny
\u8FF7 m\xED \u8FB6\u7C73 \u8FF7\u8DEF
\u9053 d\xE0o \u8FB6\u9996 \u77E5\u9053
\u8FB9 bi\u0101n \u8FB6\u529B \u65C1\u8FB9
\u8FBE d\xE1 \u8FB6\u5927 \u5230\u8FBE
\u8FD0 y\xF9n \u8FB6\u4E91 \u597D\u8FD0 cny
\u8FDE li\xE1n \u8FB6\u8F66 \u8FDE\u63A5
\u9009 xu\u01CEn \u8FB6\u5148 \u9009\u62E9
\u9003 t\xE1o \u8FB6\u5146 \u9003\u8DD1
\u901A t\u014Dng \u8FB6\u752C \u901A\u8FC7

\u5FEB ku\xE0i \u5FC4\u592C \u5FEB\u4E50 cny
\u5FD9 m\xE1ng \u5FC4\u4EA1 \u5E2E\u5FD9
\u60C5 q\xEDng \u5FC4\u9752 \u5FC3\u60C5
\u60DC x\u012B \u5FC4\u6614 \u53EF\u60DC
\u6027 x\xECng \u5FC4\u751F \u6027\u683C
\u602A gu\xE0i \u5FC4\u5723 \u5947\u602A
\u6070 qi\xE0 \u5FC4\u5408 \u6070\u597D
\u609F w\xF9 \u5FC4\u543E \u609F\u7A7A meme
\u6015 p\xE0 \u5FC4\u767D \u5BB3\u6015

\u5229 l\xEC \u79BE\u5202 \u80DC\u5229 cny
\u522B bi\xE9 \u53E6\u5202 \u522B\u4EBA
\u5230 d\xE0o \u81F3\u5202 \u5230\u8FBE
\u521A g\u0101ng \u5188\u5202 \u521A\u624D
\u5217 li\xE8 \u6B79\u5202 \u6392\u5217
\u523B k\xE8 \u4EA5\u5202 \u7ACB\u523B
\u5212 hu\xE0 \u6208\u5202 \u5212\u8239
\u521B chu\xE0ng \u4ED3\u5202 \u521B\u9020
\u5219 z\xE9 \u8D1D\u5202 \u89C4\u5219

\u961F du\xEC \u961D\u4EBA \u6392\u961F
\u9662 yu\xE0n \u961D\u5B8C \u533B\u9662
\u90FD d\u014Du \u8005\u961D \u90FD\u662F
\u90AE y\xF3u \u7531\u961D \u90AE\u7968
\u9632 f\xE1ng \u961D\u65B9 \u9632\u6B62
\u963F \u0101 \u961D\u53EF \u963F\u59E8
\u90BB l\xEDn \u4EE4\u961D \u90BB\u5C45
\u90CA ji\u0101o \u4EA4\u961D \u90CA\u6E38
\u9633 y\xE1ng \u961D\u65E5 \u592A\u9633
\u9634 y\u012Bn \u961D\u6708 \u9634\u5929

\u6B21 c\xEC \u51AB\u6B20 \u4E00\u6B21
\u519B j\u016Bn \u5196\u8F66 \u519B\u4EBA
\u987B x\u016B \u5F61\u9875 \u5FC5\u987B
\u7267 m\xF9 \u725B\u6535 \u7267\u7F8A sheep
\u516C g\u014Dng \u516B\u53B6 \u516C\u56ED
\u79C1 s\u012B \u79BE\u53B6 \u81EA\u79C1
\u53F0 t\xE1i \u53B6\u53E3 \u821E\u53F0
\u6770 ji\xE9 \u6728\u706C \u6770\u51FA
\u96EA xu\u011B \u96E8\u5F50 \u4E0B\u96EA
\u7D2F l\xE8i \u7530\u7CF8 \u52B3\u7D2F

\u6811 sh\xF9 \u6728\u53C8\u5BF8 \u5927\u6811
\u60F3 xi\u01CEng \u6728\u76EE\u5FC3 \u60F3\u5FF5
\u9EBB m\xE1 \u5E7F\u6728\u6728 \u9EBB\u70E6
\u6E56 h\xFA \u6C35\u53E4\u6708 \u6E56\u6C34
\u8C22 xi\xE8 \u8BA0\u8EAB\u5BF8 \u8C22\u8C22
\u505A zu\xF2 \u4EBB\u53E4\u6535 \u505A\u4E8B
\u6101 ch\xF3u \u79BE\u706B\u5FC3 \u53D1\u6101 meme
\u610F y\xEC \u7ACB\u65E5\u5FC3 \u610F\u601D
\u60A8 n\xEDn \u4EBB\u5C14\u5FC3 \u60A8\u597D
\u6012 n\xF9 \u5973\u53C8\u5FC3 \u6124\u6012
\u840C m\xE9ng \u8279\u65E5\u6708 \u840C\u82BD meme
\u8336 ch\xE1 \u8279\u4EBA\u6728 \u559D\u8336 food meme
\u83AB m\xF2 \u8279\u65E5\u5927 \u83AB\u540D
\u971C shu\u0101ng \u96E8\u6728\u76EE \u51B0\u971C
\u7BB1 xi\u0101ng \u7AF9\u6728\u76EE \u7BB1\u5B50
\u6625 ch\u016Bn \u4E09\u4EBA\u65E5 \u6625\u5929 cny meme
\u65B0 x\u012Bn \u7ACB\u6728\u65A4 \u65B0\u5E74 cny
\u73ED b\u0101n \u738B\u5202\u738B \u4E0A\u73ED
\u671B w\xE0ng \u4EA1\u6708\u738B \u5E0C\u671B cny
\u5750 zu\xF2 \u4EBA\u4EBA\u571F \u5750\u4E0B
\u5408 h\xE9 \u4EBA\u4E00\u53E3 \u5408\u4F5C
\u54ED k\u016B \u53E3\u53E3\u72AC \u54ED\u6CE3
\u9A82 m\xE0 \u53E3\u53E3\u9A6C \u9A82\u4EBA
\u5BAB g\u014Dng \u5B80\u53E3\u53E3 \u5BAB\u6BBF
\u7A7A k\u014Dng \u5B80\u516B\u5DE5 \u5929\u7A7A
\u9A7E ji\xE0 \u529B\u53E3\u9A6C \u9A7E\u9A76
\u667A zh\xEC \u77E2\u53E3\u65E5 \u667A\u6167
\u8F70 h\u014Dng \u8F66\u53C8\u53C8 \u8F70\u52A8
\u7686 ji\u0113 \u5315\u5315\u767D \u7686\u5927\u6B22\u559C cny
\u6247 sh\xE0n \u6237\u4E60\u4E60 \u6247\u5B50
\u5C94 ch\xE0 \u516B\u5200\u5C71 \u5C94\u8DEF
\u76C6 p\xE9n \u516B\u5200\u76BF \u82B1\u76C6
\u9526 j\u01D0n \u9485\u767D\u5DFE \u9526\u7EE3 cny
\u5B6C n\u0101o \u4E0D\u5973\u5B50 \u4E0D\u597D\u4E3A\u5B6C meme
\u63B0 b\u0101i \u624B\u5206\u624B \u63B0\u5F00 meme
\u5EA7 zu\xF2 \u5E7F\u4EBA\u4EBA\u571F \u5EA7\u4F4D
\u798F f\xFA \u793B\u4E00\u53E3\u7530 \u5E78\u798F cny meme
\u5BCC f\xF9 \u5B80\u4E00\u53E3\u7530 \u8D22\u5BCC cny
\u5668 q\xEC \u53E3\u53E3\u72AC\u53E3\u53E3 \u673A\u5668
\u8D62 y\xEDng \u4EA1\u53E3\u6708\u8D1D\u51E1 \u8D62\u5BB6 cny meme
`,RADICALS="\u6C35\u4EBB\u8BA0\u624C\u8279\u5B80\u8FB6\u9963\u7E9F\u9485\u5FC4\u5202\u961D\u72AD\u793B\u8864\u7592\u51AB\u5F73\u706C\u5F50\u5369\u4E5A\u7CF8\u6535\u5196\u5F61\u53B6",OBSCURE="\u826E\u620B\u592C\u96B9\u8C55\u4E4D\u5F0B\u5C14\u5151\u752C\u4ED1\u5188\u6B79\u4EA5\u52FF\u592D\u5B9B\u5DF3\u5C6F\u6C0F\u5F55\u53E5\u4E8F\u660F\u54B8\u4EA6\u5315\u8D64";function difficultyOf(parts){let same=parts.every(p=>p===parts[0]);if(parts.length>=3&&!same)return 3;for(let p of parts)if(RADICALS.includes(p)||OBSCURE.includes(p))return 2;return 1}var DICT=[],MAP=new Map;for(let line2 of RAW.split(`
`)){let f=line2.trim().split(/\s+/);if(f.length<4)continue;let parts=Array.from(f[2]),tags=f.slice(4),entry={c:f[0],p:f[1],parts,w:f[3],d:difficultyOf(parts),tags,neutral:tags.includes("neutral")};DICT.push(entry),MAP.set(entry.c,entry)}function entryOf(c){return MAP.get(c)}var CONFUSABLE=["\u571F\u58EB","\u5DF1\u5DF3","\u4EBA\u516B","\u5927\u592A\u72AC","\u738B\u7389\u4E3B","\u5200\u529B\u5203","\u5382\u5E7F","\u5C38\u6237","\u8D1D\u89C1","\u767D\u81EA","\u4ECA\u4EE4","\u65E5\u76EE\u4E14","\u6728\u672C\u79BE","\u5360\u53E4\u5409","\u53EF\u53F8","\u513F\u51E0","\u52FA\u53E5","\u5348\u725B","\u4E43\u53CA","\u826E\u826F","\u5151\u5144","\u7531\u7530\u7532\u7533","\u5C0F\u5C11","\u897F\u9149","\u65B9\u4E07","\u7F8A\u534A"],GROUP_OF=new Map;CONFUSABLE.forEach((group,i)=>{for(let ch of group)GROUP_OF.set(ch,i)});function confusableGroupOf(part){return GROUP_OF.has(part)?GROUP_OF.get(part):-1}var BOARD={maxX:12,maxY:14};function overlap(a,b){return Math.abs(a.x-b.x)<2&&Math.abs(a.y-b.y)<2}function covers(a,b){return a.z>b.z&&overlap(a,b)}var SHAPES=[()=>1,(u,v)=>1-(Math.abs(u)+Math.abs(v))/2,(u,v)=>Math.max(Math.abs(u),Math.abs(v)),(u,v)=>1-Math.abs(v)*.8,u=>.4+.6*Math.abs(u)];function cellsOf(z){let o=z%2,out=[];for(let y=o;y<=BOARD.maxY-o;y+=2)for(let x=o;x<=BOARD.maxX-o;x+=2)out.push({x,y,z});return out}function mirrorKey(c){return Math.min(c.x,BOARD.maxX-c.x)+","+c.y}function groupsOf(cells,rankOf){let map=new Map;for(let c of cells){let k=mirrorKey(c);map.has(k)||map.set(k,[]),map.get(k).push(c)}let groups=[...map.values()].map(cs=>({cs,rank:rankOf(cs[0])}));return groups.sort((a,b)=>a.rank-b.rank||a.cs[0].y-b.cs[0].y||a.cs[0].x-b.cs[0].x),groups}function take(groups,want,chosen){let got=0;for(let g of groups){if(got>=want)break;let left=g.cs.filter(c=>!chosen.has(c));if(left.length!==0&&left.length<=want-got){for(let c of left)chosen.add(c);got+=left.length}}if(got<want)for(let g of groups){if(got>=want)break;for(let c of g.cs){if(got>=want)break;chosen.has(c)||(chosen.add(c),got++)}}return got}var BOTTOM_SHARE=[1,.62,.5,.42,.38,.34];function layersFor(n){return n<=10?1:n<=22?2:n<=36?3:n<=54?4:n<=74?5:6}function flatLayout(n){let rows=Math.ceil(n/2),y0=Math.max(0,Math.round((BOARD.maxY-(rows-1)*3)/2)),out=[];for(let i=0;i<n;i++){let r=Math.floor(i/2),x=i===n-1&&n%2===1?BOARD.maxX/2:i%2===0?BOARD.maxX/2-1:BOARD.maxX/2+1;out.push({x,y:y0+r*3,z:0})}return out}function makeLayout(rng,n,opts={}){if(opts.flat)return flatLayout(n);let L=layersFor(n),counts=new Array(L).fill(0),rest=n-Math.round(n*BOTTOM_SHARE[L-1]),wsum=0;for(let z=1;z<L;z++)wsum+=L-z;let upper=0;for(let z=1;z<L;z++)counts[z]=2*Math.floor(rest*(L-z)/wsum/2),upper+=counts[z];counts[0]=n-upper;let shape=SHAPES[rng.int(SHAPES.length)],noise=new Map,noiseOf=c=>{let k=c.z+":"+mirrorKey(c);return noise.has(k)||noise.set(k,rng.next()),noise.get(k)},uv=c=>[c.x/BOARD.maxX*2-1,c.y/BOARD.maxY*2-1],layers=[],chosenAll=new Set,carry=0;for(let z=0;z<6&&(z<L||carry>0);z++){let want=(counts[z]||0)+carry,chosen=new Set,cells=cellsOf(z),rankOf;if(z===0)rankOf=c=>{let[u,v]=uv(c);return noiseOf(c)*.4+(1-shape(u,v))*.7+Math.abs(u)*.2+Math.abs(v)*.6};else{let below=layers[z-1],support=c=>below.filter(b=>overlap(b,c)).length;cells=cells.filter(c=>support(c)>0),rankOf=c=>{let[u,v]=uv(c);return(4-support(c))*.45+Math.abs(u)*.2+Math.abs(v)*.4+noiseOf(c)*.6}}let got=take(groupsOf(cells,rankOf),want,chosen);carry=want-got;let list=[...chosen];layers.push(list);for(let c of list)chosenAll.add(c)}if(carry>0){let bottom=new Set(layers[0]),extra=cellsOf(0).filter(c=>!layers[0].some(b=>b.x===c.x&&b.y===c.y)),groups=groupsOf(extra,c=>Math.abs(c.x-BOARD.maxX/2)+Math.abs(c.y-BOARD.maxY/2));take(groups,carry,bottom),layers[0]=[...bottom]}let out=[];for(let layer of layers){layer.sort((a,b)=>a.y-b.y||a.x-b.x);for(let c of layer)out.push({x:c.x,y:c.y,z:c.z})}return out}var BAR_SIZE=7,MAX_TILES=96,MAX_KINDS=12,THEME_TITLE={cny:"\u65B0\u6625\u7279\u8F91",animal:"\u52A8\u7269\u56ED",food:"\u5403\u8D27\u4E13\u573A",meme:"\u6C49\u5B57\u6709\u6897"},THEMES=["cny","animal","food","meme"],FIXED={1:{chars:["\u6797","\u660E","\u597D"],maxOpen:1,kind:"tutorial",title:"\u65B0\u624B\u6559\u5B66"},2:{chars:["\u53CC","\u708E","\u5C16","\u7537","\u5CA9"],maxOpen:2,kind:"normal",title:""},3:{chars:["\u68EE","\u54C1","\u9C9C","\u670B","\u5C16"],maxOpen:2,kind:"normal",title:""},4:{chars:["\u6D77","\u4F60","\u6253","\u6797","\u660E","\u946B"],maxOpen:3,kind:"normal",title:""}},WEIGHTS={tutorial:{meld:9,pair:4,open:1},normal:{meld:6,pair:3,open:1.6},relief:{meld:9,pair:4,open:1},hard:{meld:4,pair:2.5,open:2.4}};function base(mode,seed){return{mode,n:0,seed,kind:"normal",entries:[],maxOpen:3,theme:null,title:""}}function canAdd(e,st,allowConfusable){let own=new Set(e.parts);for(let p of own)if(st.comps.has(p))return!1;if(st.comps.has(e.c))return!1;for(let p of own)if(st.targets.has(p))return!1;if(!allowConfusable){let local=new Map;for(let p of own){let g=confusableGroupOf(p);if(!(g<0)){if(st.groups.has(g)&&st.groups.get(g)!==p||local.has(g)&&local.get(g)!==p)return!1;local.set(g,p)}}}return!0}function add(e,st){st.targets.add(e.c);for(let p of e.parts){st.comps.add(p);let g=confusableGroupOf(p);g>=0&&st.groups.set(g,p)}}function choose(rng,o){let pool=rng.shuffle(DICT.filter(e=>e.parts.length<=o.maxParts&&(o.d1only?e.d===1:e.d<=o.dMax))),order=o.theme?pool.filter(e=>e.tags.includes(o.theme)).concat(pool.filter(e=>!e.tags.includes(o.theme))):pool,st={comps:new Set,targets:new Set,groups:new Map},chosen=[],total=0;for(let e of order){if(chosen.length>=o.K)break;chosen.length>=3&&total+e.parts.length>o.T+1||canAdd(e,st,o.allowConfusable)&&(add(e,st),chosen.push({c:e.c,copies:1,size:e.parts.length,themed:!!o.theme&&e.tags.includes(o.theme)}),total+=e.parts.length)}if(o.theme){let themed=chosen.filter(x=>x.themed).length;for(;chosen.length>3&&themed<chosen.length/2;){let i=chosen.map(x=>x.themed).lastIndexOf(!1);total-=chosen[i].size,chosen.splice(i,1)}}for(let guard=0;total<o.T&&guard<300;guard++){let cands=chosen.filter(x2=>x2.copies<3&&total+x2.size<=MAX_TILES);if(cands.length===0)break;let x=rng.pick(cands);x.copies++,total+=x.size}return chosen.map(x=>({c:x.c,copies:x.copies}))}function themeOf(n,kind){return kind!=="normal"||n<7||n%4!==3?null:THEMES[Math.floor((n-7)/4)%THEMES.length]}function levelConfig(n){let seed=hashString("level-"+n),cfg=base("level",seed);cfg.n=n;let fixed=FIXED[n];if(fixed)return cfg.kind=fixed.kind,cfg.maxOpen=fixed.maxOpen,cfg.title=fixed.title,cfg.entries=fixed.chars.map(c=>({c,copies:1})),cfg;let rng=new RNG(seed),kind=n%5===0?"hard":n%5===1?"relief":"normal",baseT=Math.min(84,Math.round(12+1.7*n)),o={allowConfusable:!1,d1only:!1,dMax:3,theme:themeOf(n,kind)};kind==="hard"?(o.T=Math.min(MAX_TILES,baseT+Math.min(14,Math.round(4+n/2))),o.allowConfusable=!0,cfg.maxOpen=n>=20?5:4,cfg.title="\u56F0\u96BE\u5173"):kind==="relief"?(o.T=Math.max(10,Math.round(baseT*.55)),o.d1only=!0,cfg.maxOpen=3,cfg.title="\u8F7B\u677E\u4E00\u4E0B"):(o.T=baseT,o.dMax=n<10?2:3,cfg.maxOpen=n<15?3:4),o.maxParts=cfg.maxOpen+1;let perKind=Math.min(6.5,3+n/12),kindCap=kind==="hard"?MAX_KINDS:n<20?8:9;return o.K=Math.max(3,Math.min(kindCap,Math.round(o.T/perKind))),cfg.kind=kind,cfg.theme=o.theme,o.theme&&(cfg.title=THEME_TITLE[o.theme]),cfg.entries=choose(rng,o),cfg}function dailyConfig(date){let seed=hashString("daily-"+date),rng=new RNG(seed),cfg=base("daily",seed);cfg.date=date,cfg.kind="hard",cfg.maxOpen=4,cfg.title="\u6BCF\u65E5\u4E00\u9898";let T=70+rng.int(19);return cfg.entries=choose(rng,{T,K:11+rng.int(4),dMax:3,maxParts:5,allowConfusable:!0,d1only:!1,theme:null}),cfg}function count(list){let m=new Map;for(let p of list)m.set(p,(m.get(p)||0)+1);return m}function containsAll(have,parts){let h=count(have);for(let[p,k]of count(parts))if((h.get(p)||0)<k)return!1;return!0}function removeParts(have,parts){let out=have.slice();for(let p of parts)out.splice(out.indexOf(p),1);return out}function weightedPick(rng,options){let sum=0;for(let o of options)sum+=o[1];let r=rng.next()*sum;for(let o of options)if(r-=o[1],r<0)return o[0];return options[options.length-1][0]}function deal(pos,entries,rng,cap,w){let n=pos.length,under=pos.map(()=>[]),load=new Array(n).fill(0);for(let i=0;i<n;i++)for(let j=0;j<n;j++)covers(pos[i],pos[j])&&(under[i].push(j),load[j]++);let owner=new Map,partsOf=new Map,need=new Map;for(let e of entries){partsOf.set(e.c,e.parts);for(let p of e.parts)owner.set(p,e.c),need.set(p,(need.get(p)||0)+e.copies)}let bar=new Map,occ=0,inBar=c=>bar.get(c)||[],completes=p=>containsAll(inBar(owner.get(p)).concat([p]),partsOf.get(owner.get(p))),hasFinisher=()=>{for(let[q,k]of need)if(k>0&&completes(q))return!0;return!1},taken=new Array(n).fill(!1),comps=new Array(n),order=[];for(let step=0;step<n;step++){let options=[];for(let[p2,k]of need){if(k===0)continue;if(completes(p2)){options.push([p2,w.meld]);continue}let c2=owner.get(p2),ok=occ+1<cap;!ok&&occ+1===cap&&(need.set(p2,k-1),bar.set(c2,inBar(c2).concat([p2])),ok=hasFinisher(),bar.set(c2,inBar(c2).slice(0,-1)),need.set(p2,k)),ok&&options.push([p2,inBar(c2).length>0?w.pair:w.open])}if(options.length===0)return null;let p=weightedPick(rng,options),free=[];for(let i2=0;i2<n;i2++)!taken[i2]&&load[i2]===0&&free.push(i2);let i=rng.pick(free);taken[i]=!0;for(let u of under[i])load[u]--;comps[i]=p,order.push(i),need.set(p,need.get(p)-1);let c=owner.get(p);completes(p)?(bar.set(c,removeParts(inBar(c).concat([p]),partsOf.get(c))),occ-=partsOf.get(c).length-1):(bar.set(c,inBar(c).concat([p])),occ++)}return occ===0?{comps,order}:null}function buildLevel(cfg){let entries=cfg.entries.map(e=>__spreadProps(__spreadValues({},e),{parts:entryOf(e.c).parts})),targets=cfg.entries.map(e=>({c:e.c,need:e.copies})),total=entries.reduce((s,e)=>s+e.parts.length*e.copies,0);if(cfg.kind==="tutorial"){let pos=makeLayout(new RNG(cfg.seed),total,{flat:!0}),comps=[];for(let e of entries)for(let k=0;k<e.copies;k++)comps.push(...e.parts);return{tiles:pos.map((p,i)=>({comp:comps[i],x:p.x,y:p.y,z:p.z})),targets,solution:pos.map((_,i)=>i)}}let w=WEIGHTS[cfg.kind]||WEIGHTS.normal;for(let attempt=0;attempt<60;attempt++){let rng=new RNG(cfg.seed+Math.imul(attempt+1,2654435761)>>>0),pos=makeLayout(rng,total),res=deal(pos,entries,rng,cfg.maxOpen,w);if(res)return{tiles:pos.map((p,i)=>({comp:res.comps[i],x:p.x,y:p.y,z:p.z})),targets,solution:res.order}}throw new Error("\u5173\u5361\u751F\u6210\u5931\u8D25\uFF1A"+(cfg.mode==="daily"?cfg.date:"\u7B2C "+cfg.n+" \u5173"))}var SFX=["click","pick","deny","form","win","lose","shuffle","undo","hint","reward"],VOLUME={click:.6,pick:.8,deny:.5,undo:.6,hint:.7},AudioService=class{constructor(platform2,save){this.p=platform2,this.save=save,this.handles={}}_get(name){let h=this.handles[name];return h||(h=this.p.audio.create("audio/"+name+".wav",{volume:VOLUME[name]===void 0?.9:VOLUME[name]}),this.handles[name]=h),h}preload(){for(let i=0;i<SFX.length;i++)this._get(SFX[i])}play(name){this.save.data.settings.sfx&&this._get(name).play()}startMusic(){}pauseMusic(){}resumeMusic(){}};var AdPolicy=class{constructor({minLevel=3,cooldown=90,warmup=60}={}){this.minLevel=minLevel,this.cooldown=cooldown,this.warmup=warmup,this.lastAdAt=-1/0,this.rewardedThisRound=!1}startRound(){this.rewardedThisRound=!1}noteRewarded(now){this.lastAdAt=now,this.rewardedThisRound=!0}noteInterstitial(now){this.lastAdAt=now}allowInterstitial({now,level,launchedAt}){return level>=this.minLevel&&!this.rewardedThisRound&&now-launchedAt>=this.warmup&&now-this.lastAdAt>=this.cooldown}};var AdService=class{constructor(app2){this.app=app2,this.p=app2.p,this.policy=new AdPolicy,this.launchedAt=this._now(),this.busy=!1,this.freeCap=this.p.name==="douyin"?20:3,this.iosStars=4,this.iosLastRegen=this._now()}_now(){return this.p.now()/1e3}preload(){this.p.ads.preload()}rewarded(){let app2=this.app;if(this.p.name==="ios"){let now=this._now(),regen=Math.floor(Math.max(0,now-this.iosLastRegen)/25);if(regen>0&&(this.iosStars=Math.min(5,this.iosStars+regen),this.iosLastRegen+=regen*25),this.iosStars>0)return this.iosStars--,app2.toast("\u6D88\u8017 1 \u9897\u7075\u611F\u661F\u89E3\u9501\u63D0\u793A\u9053\u5177\uFF08\u6BCF25\u79D2\u81EA\u52A8\u6062\u590D\uFF09"),Promise.resolve(!0);let left=Math.max(1,Math.ceil(25-(now-this.iosLastRegen)));return app2.toast("\u7075\u611F\u661F\u5145\u80FD\u4E2D\uFF0C\u7EA6 "+left+" \u79D2\u540E\u53EF\u7528"),Promise.resolve(!1)}return this.busy?Promise.resolve(!1):this.p.ads.hasRewarded?(this.busy=!0,app2.audio.pauseMusic(),this.p.ads.showRewarded().catch(()=>"unavailable").then(result=>(app2.audio.resumeMusic(),this.busy=!1,result==="done"?(this.policy.noteRewarded(this._now()),!0):result==="skipped"?(app2.toast("\u5B8C\u6574\u770B\u5B8C\u89C6\u9891\u624D\u80FD\u83B7\u5F97\u5956\u52B1"),!1):takeFreeGrant(app2.save.data,dateKey(new Date),this.freeCap)?(app2.save.commit(),app2.toast("\u5E7F\u544A\u6682\u65F6\u6CA1\u6709\u51C6\u5907\u597D\uFF0C\u8FD9\u6B21\u514D\u8D39\u9001\u4F60"),!0):(app2.toast("\u5E7F\u544A\u8FD8\u5728\u51C6\u5907\u4E2D\uFF0C\u8BF7\u7A0D\u540E\u518D\u8BD5"),!1)))):(app2.toast("\u6D4B\u8BD5\u6A21\u5F0F\uFF1A\u672A\u914D\u7F6E\u5E7F\u544A\u4F4D\uFF0C\u76F4\u63A5\u53D1\u653E\u5956\u52B1"),Promise.resolve(!0))}maybeInterstitial(){if(this.p.name==="ios")return Promise.resolve(!1);let now=this._now();return this.policy.allowInterstitial({now,level:this.app.save.data.level,launchedAt:this.launchedAt})?(this.busy=!0,this.app.audio.pauseMusic(),this.p.ads.showInterstitial().catch(()=>!1).then(shown=>(this.busy=!1,this.app.audio.resumeMusic(),shown&&this.policy.noteInterstitial(this._now()),shown))):Promise.resolve(!1)}startRound(){this.policy.startRound(),this.p.ads.hideBanner()}banner(show){show?this.p.ads.showBanner():this.p.ads.hideBanner()}};var injected=typeof define_CONFIG_default!="undefined"?define_CONFIG_default:{},isIos=!0;function adIds(p){let o=injected[p]||{};return{rewarded:o.rewardedAdId||"",interstitial:o.interstitialAdId||"",banner:o.bannerAdId||""}}var GAME={name:isIos?"\u5B57\u6797\u62FC\u62FC\u4E50":injected.name||"\u62FC\u4E86\u4E2A\u5B57",slogan:isIos?"\u8DA3\u5473\u6C49\u5B57\u504F\u65C1\u5DE5\u574A \xB7 550 \u5B57\u6C89\u6D78\u62FC\u5B57":injected.slogan||"\u504F\u65C1\u51D1\u4E00\u51D1\uFF0C\u62FC\u51FA\u4E00\u4E2A\u5B57",version:injected.version||"1.0.0",copyrightNo:isIos?"":injected.copyrightNo||"",copyrightOwner:isIos?"":injected.copyrightOwner||"",shareTopics:injected.shareTopics||["\u5B57\u6797\u62FC\u62FC\u4E50","\u6C49\u5B57\u6E38\u620F"]},ADS={wechat:adIds("wechat"),douyin:adIds("douyin")},HEALTH_ADVICE=["\u62B5\u5236\u4E0D\u826F\u6E38\u620F\uFF0C\u62D2\u7EDD\u76D7\u7248\u6E38\u620F\u3002","\u6CE8\u610F\u81EA\u6211\u4FDD\u62A4\uFF0C\u8C28\u9632\u53D7\u9A97\u4E0A\u5F53\u3002","\u9002\u5EA6\u6E38\u620F\u76CA\u8111\uFF0C\u6C89\u8FF7\u6E38\u620F\u4F24\u8EAB\u3002","\u5408\u7406\u5B89\u6392\u65F6\u95F4\uFF0C\u4EAB\u53D7\u5065\u5EB7\u751F\u6D3B\u3002"];var FONT='"PingFang SC","Hiragino Sans GB","Songti SC","Microsoft YaHei",sans-serif',UI={bgTop:"#CF4A33",bgBottom:"#6E1A17",panel:"#8E2B22",panelDark:"#6A1C17",panelEdge:"#F3C86A",field:"#5E1714",fieldEdge:"#D9704F",text:"#FFFFFF",dim:"#FFDCCF",gold:"#FFD76A",danger:"#FFE14D",ok:"#7BE38D",ink:"rgba(58,10,8,0.9)"},BTN={gold:{top:"#FFDD7C",bottom:"#F2A81D",lip:"#A86A00"},green:{top:"#5BE39A",bottom:"#22B565",lip:"#0F7A40"},blue:{top:"#6AB0FF",bottom:"#2F78E8",lip:"#1A4FB0"},orange:{top:"#FFB454",bottom:"#F58A1F",lip:"#B85F0A"},red:{top:"#FF7A86",bottom:"#E8394C",lip:"#A81F31"},gray:{top:"#C9958A",bottom:"#9C5F55",lip:"#6B3932"}};var ease={outCubic:t=>1-Math.pow(1-t,3),inCubic:t=>t*t*t,inOut:t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2,outBack:t=>1+2.70158*Math.pow(t-1,3)+1.70158*Math.pow(t-1,2),outElastic:t=>t===0||t===1?t:Math.pow(2,-10*t)*Math.sin((t*10-.75)*(2*Math.PI/3))+1};function rr(ctx,x,y,w,h,r){let m=Math.min(w,h)/2;r>m&&(r=m),ctx.beginPath(),ctx.moveTo(x+r,y),ctx.lineTo(x+w-r,y),ctx.arcTo(x+w,y,x+w,y+r,r),ctx.lineTo(x+w,y+h-r),ctx.arcTo(x+w,y+h,x+w-r,y+h,r),ctx.lineTo(x+r,y+h),ctx.arcTo(x,y+h,x,y+h-r,r),ctx.lineTo(x,y+r),ctx.arcTo(x,y,x+r,y,r),ctx.closePath()}function fillRR(ctx,x,y,w,h,r,color){rr(ctx,x,y,w,h,r),ctx.fillStyle=color,ctx.fill()}function strokeRR(ctx,x,y,w,h,r,color,lw){rr(ctx,x,y,w,h,r),ctx.strokeStyle=color,ctx.lineWidth=lw,ctx.stroke()}function vGrad(ctx,y0,y1,c0,c1){let g=ctx.createLinearGradient(0,y0,0,y1);return g.addColorStop(0,c0),g.addColorStop(1,c1),g}function text(ctx,str2,x,y,o={}){let size=o.size||32;ctx.font=(o.weight||"bold")+" "+size+"px "+FONT,ctx.textAlign=o.align||"center",ctx.textBaseline=o.baseline||"middle",o.alpha!==void 0&&(ctx.globalAlpha=o.alpha),o.shadow&&(ctx.fillStyle=o.shadow,ctx.fillText(str2,x,y+Math.max(2,size*.07))),o.stroke&&(ctx.lineJoin="round",ctx.strokeStyle=o.stroke,ctx.lineWidth=o.strokeWidth||Math.max(4,size*.16),ctx.strokeText(str2,x,y)),ctx.fillStyle=o.color||UI.text,ctx.fillText(str2,x,y),o.alpha!==void 0&&(ctx.globalAlpha=1)}function textWidth(ctx,str2,size,weight){return ctx.font=(weight||"bold")+" "+size+"px "+FONT,ctx.measureText(str2).width}function wrapText(ctx,str2,maxW,size,weight){ctx.font=(weight||"bold")+" "+size+"px "+FONT;let lines=[],line2="";for(let ch of str2){if(ch===`
`){lines.push(line2),line2="";continue}line2&&ctx.measureText(line2+ch).width>maxW?(lines.push(line2),line2=ch):line2+=ch}return line2&&lines.push(line2),lines}function line(ctx,pts,color,lw){ctx.beginPath(),ctx.moveTo(pts[0],pts[1]);for(let i=2;i<pts.length;i+=2)ctx.lineTo(pts[i],pts[i+1]);ctx.strokeStyle=color,ctx.lineWidth=lw,ctx.lineCap="round",ctx.lineJoin="round",ctx.stroke()}function circle(ctx,x,y,r,color){ctx.beginPath(),ctx.arc(x,y,r,0,Math.PI*2),ctx.fillStyle=color,ctx.fill()}var icons={video(ctx,cx,cy,s,c="#fff"){let w=s,h=s*.74;fillRR(ctx,cx-w/2,cy-h/2,w,h,s*.18,c),ctx.beginPath(),ctx.moveTo(cx-s*.14,cy-s*.2),ctx.lineTo(cx+s*.22,cy),ctx.lineTo(cx-s*.14,cy+s*.2),ctx.closePath(),ctx.fillStyle="#E8590C",ctx.fill()},play(ctx,cx,cy,s,c="#fff"){ctx.beginPath(),ctx.moveTo(cx-s*.3,cy-s*.42),ctx.lineTo(cx+s*.44,cy),ctx.lineTo(cx-s*.3,cy+s*.42),ctx.closePath(),ctx.fillStyle=c,ctx.fill()},pause(ctx,cx,cy,s,c="#fff"){fillRR(ctx,cx-s*.32,cy-s*.36,s*.22,s*.72,s*.07,c),fillRR(ctx,cx+s*.1,cy-s*.36,s*.22,s*.72,s*.07,c)},bomb(ctx,cx,cy,s){let r=s*.34,by=cy+s*.1;line(ctx,[cx+r*.5,by-r*.9,cx+r*.9,by-r*1.5],"#C9A46B",s*.09),circle(ctx,cx,by,r,"#2B2B3A"),circle(ctx,cx-r*.35,by-r*.35,r*.26,"#6B6B85"),fillRR(ctx,cx+r*.2,by-r*1.15,r*.6,r*.4,r*.1,"#4A4A60");let fx=cx+r*.95,fy=by-r*1.6;circle(ctx,fx,fy,s*.11,"#FFD34D"),circle(ctx,fx,fy,s*.055,"#FF6B3D")},magnet(ctx,cx,cy,s){let r=s*.26,lw=s*.2,top=cy-s*.02;ctx.beginPath(),ctx.moveTo(cx-r,top-s*.3),ctx.lineTo(cx-r,top),ctx.arc(cx,top,r,Math.PI,0,!0),ctx.lineTo(cx+r,top-s*.3),ctx.strokeStyle="#FF4D5E",ctx.lineWidth=lw,ctx.lineCap="butt",ctx.stroke(),ctx.fillStyle="#F2F2FA",ctx.fillRect(cx-r-lw/2,top-s*.4,lw,s*.15),ctx.fillRect(cx+r-lw/2,top-s*.4,lw,s*.15)},refresh(ctx,cx,cy,s,c="#fff"){let r=s*.32,lw=s*.11;ctx.lineCap="round",ctx.strokeStyle=c,ctx.lineWidth=lw;for(let k=0;k<2;k++){let a0=k*Math.PI+.35,a1=a0+Math.PI*.72;ctx.beginPath(),ctx.arc(cx,cy,r,a0,a1),ctx.stroke();let ex=cx+Math.cos(a1)*r,ey=cy+Math.sin(a1)*r,t=a1+Math.PI/2;ctx.beginPath(),ctx.moveTo(ex+Math.cos(t)*s*.16,ey+Math.sin(t)*s*.16),ctx.lineTo(ex+Math.cos(a1)*s*.15,ey+Math.sin(a1)*s*.15),ctx.lineTo(ex-Math.cos(a1)*s*.15,ey-Math.sin(a1)*s*.15),ctx.closePath(),ctx.fillStyle=c,ctx.fill()}},gear(ctx,cx,cy,s,c="#fff"){let r=s*.27;ctx.save(),ctx.translate(cx,cy),ctx.fillStyle=c;for(let i=0;i<8;i++)ctx.rotate(Math.PI/4),ctx.fillRect(-s*.08,-r-s*.13,s*.16,s*.2);ctx.restore(),ctx.beginPath(),ctx.arc(cx,cy,r,0,Math.PI*2),ctx.strokeStyle=c,ctx.lineWidth=s*.15,ctx.stroke()},home(ctx,cx,cy,s,c="#fff"){ctx.beginPath(),ctx.moveTo(cx-s*.42,cy-s*.02),ctx.lineTo(cx,cy-s*.4),ctx.lineTo(cx+s*.42,cy-s*.02),ctx.lineTo(cx+s*.3,cy-s*.02),ctx.lineTo(cx+s*.3,cy+s*.36),ctx.lineTo(cx+s*.08,cy+s*.36),ctx.lineTo(cx+s*.08,cy+s*.12),ctx.lineTo(cx-s*.08,cy+s*.12),ctx.lineTo(cx-s*.08,cy+s*.36),ctx.lineTo(cx-s*.3,cy+s*.36),ctx.lineTo(cx-s*.3,cy-s*.02),ctx.closePath(),ctx.fillStyle=c,ctx.fill()},retry(ctx,cx,cy,s,c="#fff"){let r=s*.3;ctx.beginPath(),ctx.arc(cx,cy,r,-Math.PI*.35,Math.PI*1.35),ctx.strokeStyle=c,ctx.lineWidth=s*.12,ctx.lineCap="round",ctx.stroke();let ax=cx+Math.cos(-Math.PI*.35)*r,ay=cy+Math.sin(-Math.PI*.35)*r;ctx.beginPath(),ctx.moveTo(ax-s*.2,ay-s*.14),ctx.lineTo(ax+s*.12,ay-s*.16),ctx.lineTo(ax+s*.04,ay+s*.16),ctx.closePath(),ctx.fillStyle=c,ctx.fill()},share(ctx,cx,cy,s,c="#fff"){let lw=s*.11;line(ctx,[cx-s*.3,cy-s*.05,cx-s*.3,cy+s*.34,cx+s*.3,cy+s*.34,cx+s*.3,cy-s*.05],c,lw),line(ctx,[cx,cy+s*.1,cx,cy-s*.36],c,lw),line(ctx,[cx-s*.17,cy-s*.2,cx,cy-s*.38,cx+s*.17,cy-s*.2],c,lw)},close(ctx,cx,cy,s,c="#fff"){let d=s*.26;line(ctx,[cx-d,cy-d,cx+d,cy+d],c,s*.14),line(ctx,[cx+d,cy-d,cx-d,cy+d],c,s*.14)},check(ctx,cx,cy,s,c="#fff"){line(ctx,[cx-s*.3,cy+s*.02,cx-s*.08,cy+s*.24,cx+s*.32,cy-s*.22],c,s*.16)},sound(ctx,cx,cy,s,c="#fff",on=!0){ctx.beginPath(),ctx.moveTo(cx-s*.38,cy-s*.12),ctx.lineTo(cx-s*.2,cy-s*.12),ctx.lineTo(cx+s*.02,cy-s*.32),ctx.lineTo(cx+s*.02,cy+s*.32),ctx.lineTo(cx-s*.2,cy+s*.12),ctx.lineTo(cx-s*.38,cy+s*.12),ctx.closePath(),ctx.fillStyle=c,ctx.fill(),ctx.strokeStyle=c,ctx.lineWidth=s*.09,ctx.lineCap="round",on?(ctx.beginPath(),ctx.arc(cx+s*.04,cy,s*.2,-.8,.8),ctx.stroke(),ctx.beginPath(),ctx.arc(cx+s*.04,cy,s*.36,-.8,.8),ctx.stroke()):(line(ctx,[cx+s*.16,cy-s*.14,cx+s*.4,cy+s*.14],c,s*.09),line(ctx,[cx+s*.4,cy-s*.14,cx+s*.16,cy+s*.14],c,s*.09))},music(ctx,cx,cy,s,c="#fff"){circle(ctx,cx-s*.2,cy+s*.24,s*.13,c),circle(ctx,cx+s*.24,cy+s*.16,s*.13,c),line(ctx,[cx-s*.09,cy+s*.24,cx-s*.09,cy-s*.3,cx+s*.35,cy-s*.38,cx+s*.35,cy+s*.16],c,s*.09)},vibrate(ctx,cx,cy,s,c="#fff"){strokeRR(ctx,cx-s*.17,cy-s*.32,s*.34,s*.64,s*.07,c,s*.09),line(ctx,[cx-s*.32,cy-s*.14,cx-s*.32,cy+s*.14],c,s*.08),line(ctx,[cx+s*.32,cy-s*.14,cx+s*.32,cy+s*.14],c,s*.08),line(ctx,[cx-s*.44,cy-s*.06,cx-s*.44,cy+s*.06],c,s*.08),line(ctx,[cx+s*.44,cy-s*.06,cx+s*.44,cy+s*.06],c,s*.08)},trophy(ctx,cx,cy,s,c="#FFD34D"){ctx.beginPath(),ctx.moveTo(cx-s*.24,cy-s*.36),ctx.lineTo(cx+s*.24,cy-s*.36),ctx.lineTo(cx+s*.2,cy-s*.02),ctx.quadraticCurveTo(cx,cy+s*.2,cx-s*.2,cy-s*.02),ctx.closePath(),ctx.fillStyle=c,ctx.fill(),ctx.strokeStyle=c,ctx.lineWidth=s*.07,ctx.beginPath(),ctx.arc(cx-s*.27,cy-s*.2,s*.12,Math.PI*.5,Math.PI*1.5),ctx.stroke(),ctx.beginPath(),ctx.arc(cx+s*.27,cy-s*.2,s*.12,-Math.PI*.5,Math.PI*.5),ctx.stroke(),ctx.fillStyle=c,ctx.fillRect(cx-s*.04,cy+s*.06,s*.08,s*.16),fillRR(ctx,cx-s*.2,cy+s*.22,s*.4,s*.12,s*.03,c)},calendar(ctx,cx,cy,s,c="#fff"){strokeRR(ctx,cx-s*.34,cy-s*.28,s*.68,s*.62,s*.09,c,s*.09),ctx.fillStyle=c,ctx.fillRect(cx-s*.34,cy-s*.28,s*.68,s*.18),line(ctx,[cx-s*.16,cy-s*.4,cx-s*.16,cy-s*.24],c,s*.09),line(ctx,[cx+s*.16,cy-s*.4,cx+s*.16,cy-s*.24],c,s*.09),circle(ctx,cx-s*.14,cy+s*.1,s*.06,c),circle(ctx,cx+s*.14,cy+s*.1,s*.06,c)},infinity(ctx,cx,cy,s,c="#fff"){let a=s*.2;ctx.beginPath(),ctx.moveTo(cx,cy),ctx.bezierCurveTo(cx+a,cy-a*1.5,cx+a*2.2,cy-a*1.2,cx+a*2.2,cy),ctx.bezierCurveTo(cx+a*2.2,cy+a*1.2,cx+a,cy+a*1.5,cx,cy),ctx.bezierCurveTo(cx-a,cy-a*1.5,cx-a*2.2,cy-a*1.2,cx-a*2.2,cy),ctx.bezierCurveTo(cx-a*2.2,cy+a*1.2,cx-a,cy+a*1.5,cx,cy),ctx.strokeStyle=c,ctx.lineWidth=s*.11,ctx.lineCap="round",ctx.stroke()},gift(ctx,cx,cy,s){fillRR(ctx,cx-s*.34,cy-s*.08,s*.68,s*.44,s*.06,"#FF4D5E"),fillRR(ctx,cx-s*.4,cy-s*.24,s*.8,s*.2,s*.06,"#FF7A86"),ctx.fillStyle="#FFD34D",ctx.fillRect(cx-s*.07,cy-s*.24,s*.14,s*.6),ctx.strokeStyle="#FFD34D",ctx.lineWidth=s*.08,ctx.beginPath(),ctx.arc(cx-s*.13,cy-s*.32,s*.11,0,Math.PI*2),ctx.stroke(),ctx.beginPath(),ctx.arc(cx+s*.13,cy-s*.32,s*.11,0,Math.PI*2),ctx.stroke()},camera(ctx,cx,cy,s,c="#fff"){fillRR(ctx,cx-s*.38,cy-s*.22,s*.52,s*.44,s*.08,c),ctx.beginPath(),ctx.moveTo(cx+s*.18,cy),ctx.lineTo(cx+s*.4,cy-s*.2),ctx.lineTo(cx+s*.4,cy+s*.2),ctx.closePath(),ctx.fillStyle=c,ctx.fill()},help(ctx,cx,cy,s,c="#fff"){text(ctx,"?",cx,cy+s*.03,{size:s*.8,color:c})},bulb(ctx,cx,cy,s,c="#fff"){ctx.beginPath(),ctx.arc(cx,cy-s*.1,s*.27,Math.PI*.8,Math.PI*2.2),ctx.lineTo(cx+s*.12,cy+s*.2),ctx.lineTo(cx-s*.12,cy+s*.2),ctx.closePath(),ctx.fillStyle=c,ctx.fill(),fillRR(ctx,cx-s*.13,cy+s*.24,s*.26,s*.08,s*.03,c),fillRR(ctx,cx-s*.09,cy+s*.35,s*.18,s*.07,s*.03,c)},book(ctx,cx,cy,s,c="#fff"){ctx.fillStyle=c,ctx.beginPath(),ctx.moveTo(cx-s*.04,cy-s*.24),ctx.quadraticCurveTo(cx-s*.22,cy-s*.34,cx-s*.42,cy-s*.27),ctx.lineTo(cx-s*.42,cy+s*.27),ctx.quadraticCurveTo(cx-s*.22,cy+s*.2,cx-s*.04,cy+s*.3),ctx.closePath(),ctx.fill(),ctx.beginPath(),ctx.moveTo(cx+s*.04,cy-s*.24),ctx.quadraticCurveTo(cx+s*.22,cy-s*.34,cx+s*.42,cy-s*.27),ctx.lineTo(cx+s*.42,cy+s*.27),ctx.quadraticCurveTo(cx+s*.22,cy+s*.2,cx+s*.04,cy+s*.3),ctx.closePath(),ctx.fill()},undo(ctx,cx,cy,s,c="#fff"){let r=s*.26;ctx.beginPath(),ctx.moveTo(cx-s*.2,cy-s*.18),ctx.lineTo(cx+s*.1,cy-s*.18),ctx.arc(cx+s*.1,cy-s*.18+r,r,-Math.PI/2,Math.PI/2),ctx.lineTo(cx-s*.26,cy-s*.18+r*2),ctx.strokeStyle=c,ctx.lineWidth=s*.12,ctx.lineCap="round",ctx.lineJoin="round",ctx.stroke(),ctx.beginPath(),ctx.moveTo(cx-s*.42,cy-s*.18),ctx.lineTo(cx-s*.16,cy-s*.38),ctx.lineTo(cx-s*.16,cy+s*.02),ctx.closePath(),ctx.fillStyle=c,ctx.fill()},out3(ctx,cx,cy,s,c="#fff"){let w=s*.2,h=s*.3;for(let i=-1;i<=1;i++)fillRR(ctx,cx+i*s*.26-w/2,cy+s*.1,w,h,s*.05,c);line(ctx,[cx,cy-s*.02,cx,cy-s*.38],c,s*.1),line(ctx,[cx-s*.15,cy-s*.24,cx,cy-s*.4,cx+s*.15,cy-s*.24],c,s*.1)},hand(ctx,cx,cy,s){ctx.save(),ctx.translate(cx,cy),ctx.rotate(-.35),fillRR(ctx,-s*.1,-s*.5,s*.22,s*.6,s*.11,"#FFE4C4"),fillRR(ctx,-s*.3,-s*.06,s*.62,s*.5,s*.16,"#FFE4C4"),strokeRR(ctx,-s*.1,-s*.5,s*.22,s*.6,s*.11,"#7A5A3A",s*.035),ctx.restore()}};var KAI='"Kaiti SC","STKaiti","KaiTi","\u6977\u4F53",'+FONT,INK="#1F1A16",RED="#C9302C",GRID="rgba(214,72,60,0.85)",GRID_DASH="rgba(214,72,60,0.45)";function tileDepth(h){return Math.max(4,Math.round(h*.1))}function dashed(ctx,x0,y0,x1,y1,seg,width,color){let len=Math.hypot(x1-x0,y1-y0),n=Math.max(1,Math.floor(len/(seg*2))),dx=(x1-x0)/(n*2),dy=(y1-y0)/(n*2);ctx.strokeStyle=color,ctx.lineWidth=width,ctx.beginPath();for(let i=0;i<n;i++)ctx.moveTo(x0+dx*2*i,y0+dy*2*i),ctx.lineTo(x0+dx*(2*i+1),y0+dy*(2*i+1));ctx.stroke()}function drawBlank(ctx,x,y,w,h){let d=tileDepth(h),r=w*.14;fillRR(ctx,x,y+d,w,h,r,"#8E2A1E"),fillRR(ctx,x,y+d*.45,w,h,r,"#E2CFA8"),rr(ctx,x,y,w,h,r),ctx.fillStyle=vGrad(ctx,y,y+h,"#FFFDF5","#F4EAD2"),ctx.fill(),strokeRR(ctx,x+.5,y+.5,w-1,h-1,r,"rgba(140,70,40,0.5)",Math.max(1,w*.02))}function grid(ctx,x,y,w,h){let side=Math.min(w,h)*.8,gx=x+(w-side)/2,gy=y+(h-side)/2,lw=Math.max(1,w*.022);ctx.strokeStyle=GRID,ctx.lineWidth=lw,ctx.strokeRect(gx,gy,side,side);let seg=Math.max(2,side*.045);return dashed(ctx,gx+side/2,gy,gx+side/2,gy+side,seg,lw*.8,GRID_DASH),dashed(ctx,gx,gy+side/2,gx+side,gy+side/2,seg,lw*.8,GRID_DASH),{gx,gy,side}}function glyph(ctx,ch,cx,cy,size,color){ctx.font="bold "+size+"px "+KAI,ctx.textAlign="center",ctx.textBaseline="middle",ctx.fillStyle=color,ctx.fillText(ch,cx,cy)}function drawFace(ctx,comp,x,y,w,h,color=INK){let g=grid(ctx,x,y,w,h);glyph(ctx,comp,g.gx+g.side/2,g.gy+g.side*.53,g.side*.86,color)}var TileAtlas=class{constructor(platform2,scale){this.p=platform2,this.scale=scale,this.cache=new Map}_sprite(key,w,h,paint){let cv=this.cache.get(key);if(!cv){let s=this.scale;cv=this.p.createCanvas(Math.ceil((w+2)*s),Math.ceil((h+tileDepth(h)+2)*s));let c=cv.getContext("2d");c.setTransform(s,0,0,s,0,0),drawBlank(c,1,1,w,h),paint(c),this.cache.set(key,cv)}return cv}draw(ctx,comp,x,y,w,h,dw=w,dh=h){let cv=this._sprite(comp+"|"+w+"|"+h,w,h,c=>drawFace(c,comp,1,1,w,h)),k=dw/w;ctx.drawImage(cv,x-k,y-k,(w+2)*k,(h+tileDepth(h)+2)*(dh/h))}shade(ctx,x,y,w,h,alpha=.5){fillRR(ctx,x,y,w,h+tileDepth(h),w*.14,"rgba(50,10,6,"+alpha+")")}drawGlyph(ctx,ch,color,x,y,w,h){let cv=this._sprite("g"+ch+color+"|"+w+"|"+h,w,h,c=>drawFace(c,ch,1,1,w,h,color));ctx.drawImage(cv,x-1,y-1,w+2,h+tileDepth(h)+2)}clear(){this.cache.clear()}},TILE_COLORS={INK,RED,GOLD:"#B8860B"};var DEFAULT_TITLES=["\u504F\u65C1\u51D1\u4E00\u51D1\u5C31\u80FD\u6D88\uFF1A\u6728+\u6728=\u6797\uFF0C\u4F60\u80FD\u62FC\u51E0\u5173\uFF1F","\u8BA4\u8BC6\u8FD9\u4E48\u591A\u5E74\u7684\u5B57\uFF0C\u7B2C 5 \u5173\u6211\u5C45\u7136\u62FC\u4E0D\u51FA\u6765","\u4E09\u4E2A\u300C\u725B\u300D\u62FC\u6210\u4EC0\u4E48\u5B57\uFF1F\u6211\u4E5F\u662F\u4ECA\u5929\u624D\u77E5\u9053"],ShareService=class{constructor(app2){this.app=app2,this.card=null,app2.p.share.setDefault(()=>this.defaultPayload())}defaultPayload(){return{title:DEFAULT_TITLES[Math.floor(Math.random()*DEFAULT_TITLES.length)],imageUrl:this._cardImage(GAME.slogan,""),query:""}}resultPayload(r){if(r.mode==="daily"){let p=r.date.split("-");return{title:Number(p[1])+"\u6708"+Number(p[2])+"\u65E5"+"\u7684\u6BCF\u65E5\u4E00\u9898\u6211\u62FC\u51FA\u4E86\u3010"+r.title+"\u3011\uFF0C\u540C\u4E00\u9898\u4F60\u884C\u5417\uFF1F",query:"m=daily&d="+r.date+"&t="+encodeURIComponent(r.title),imageUrl:this._cardImage("\u6BCF\u65E5\u4E00\u9898 \xB7 \u5DF2\u8FC7",r.title)}}return{title:"\u7B2C "+r.level+" \u5173\u6211\u62FC\u51FA\u4E86\u3010"+r.title+"\u3011\uFF0C\u4F60\u80FD\u8FFD\u4E0A\u5417\uFF1F",query:"m=level&l="+r.level+"&t="+encodeURIComponent(r.title),imageUrl:this._cardImage("\u7B2C "+r.level+" \u5173 \xB7 \u8FC7\u5173",r.title)}}shareResult(r){return this.app.p.share.share(this.resultPayload(r))}shareVideo(r){let p=this.resultPayload(r);return this.app.p.recorder.share({title:p.title,query:p.query,topics:GAME.shareTopics})}_cardImage(headline,badge){let app2=this.app;try{this.card||(this.card=app2.p.createCanvas(500,400));let cv=this.card,ctx=cv.getContext("2d");ctx.setTransform(1,0,0,1,0,0),ctx.fillStyle=vGrad(ctx,0,400,UI.bgTop,UI.bgBottom),ctx.fillRect(0,0,500,400);let chars=GAME.name.slice(0,4).split(""),colors=[TILE_COLORS.RED,TILE_COLORS.INK,TILE_COLORS.INK,TILE_COLORS.RED],tw=96,th=104,x0=(500-chars.length*(tw+10)+10)/2;for(let i=0;i<chars.length;i++)app2.atlas.drawGlyph(ctx,chars[i],colors[i%4],x0+i*(tw+10),badge?40:78,tw,th);return badge?(text(ctx,"\u3010"+badge+"\u3011",250,232,{size:60,color:UI.gold,stroke:UI.ink,strokeWidth:10}),text(ctx,headline,250,316,{size:34})):text(ctx,headline,250,290,{size:30}),app2.p.share.canvasToImage(cv)}catch(e){return""}}};var SHOW_TIME=1.8,LoadingScene=class{constructor(app2){this.app=app2,this.t=0,this.done=!1}enter(){this.app.audio.preload(),this.app.ads.preload()}busy(){return!0}update(dt){this.t+=dt,!this.done&&this.t>=SHOW_TIME&&(this.done=!0,this.app.goHome())}draw(ctx){let{app:app2}=this,cx=app2.W/2;drawLogo(ctx,app2,cx,app2.H*.24,124);let y0=app2.H*.56;text(ctx,"\u5065\u5EB7\u6E38\u620F\u5FE0\u544A",cx,y0,{size:34,color:UI.gold});for(let i=0;i<HEALTH_ADVICE.length;i++)text(ctx,HEALTH_ADVICE[i],cx,y0+62+i*46,{size:28,color:UI.dim,weight:"normal"});let bw=420,by=app2.H-app2.safeBottom-170;if(fillRR(ctx,cx-bw/2,by,bw,16,8,"rgba(0,0,0,0.3)"),fillRR(ctx,cx-bw/2,by,Math.max(16,bw*Math.min(1,this.t/SHOW_TIME)),16,8,UI.gold),GAME.copyrightNo){let owner=GAME.copyrightOwner?"\u8457\u4F5C\u6743\u4EBA\uFF1A"+GAME.copyrightOwner+"\u3000":"";text(ctx,owner+"\u767B\u8BB0\u53F7\uFF1A"+GAME.copyrightNo,cx,by+62,{size:22,color:UI.dim,weight:"normal"})}}};function drawLogo(ctx,app2,cx,y,tw){let chars=Array.from(GAME.name).slice(0,5),w=chars.length>4?Math.round(tw*.84):tw,colors=[TILE_COLORS.RED,TILE_COLORS.INK,TILE_COLORS.INK,TILE_COLORS.RED,TILE_COLORS.INK],th=Math.round(w*1.08),gap=chars.length>4?10:14,x0=cx-(chars.length*(w+gap)-gap)/2;for(let i=0;i<chars.length;i++){let x=x0+i*(w+gap);ctx.save(),ctx.translate(x+w/2,y+th/2),ctx.rotate((i%2===0?-1:1)*3*Math.PI/180),fillRR(ctx,-w/2+4,-th/2+14,w,th,w*.14,"rgba(40,0,0,0.3)"),app2.atlas.drawGlyph(ctx,chars[i],colors[i%colors.length],-w/2,-th/2,w,th),ctx.restore()}}var Button=class{constructor(o){this.x=0,this.y=0,this.w=220,this.h=96,this.label="",this.sub="",this.icon=null,this.style="green",this.size=38,this.ad=!1,this.badge=null,this.round=!1,this.visible=!0,this.enabled=!0,this.onTap=null,this.glow=!1,Object.assign(this,o),this.down=!1,this.press=0}hit(px,py){if(!this.visible||!this.enabled)return!1;let m=10;return px>=this.x-m&&px<=this.x+this.w+m&&py>=this.y-m&&py<=this.y+this.h+m}update(dt){let target=this.down?1:0;this.press+=(target-this.press)*Math.min(1,dt*28)}draw(ctx,time=0){if(!this.visible)return;let s=BTN[this.style]||BTN.green,{x,w,h}=this,lip=this.round?6:9,y=this.y+this.press*(lip-2),r=this.round?h/2:Math.min(30,h*.34);if(this.enabled||(ctx.globalAlpha=.45),this.glow){let a=.25+.2*Math.sin(time*5);strokeRR(ctx,x-7,y-7,w+14,h+lip+14,r+7,"rgba(255,255,255,"+a.toFixed(3)+")",6)}fillRR(ctx,x,this.y+lip,w,h,r,s.lip),rr(ctx,x,y,w,h,r),ctx.fillStyle=vGrad(ctx,y,y+h,s.top,s.bottom),ctx.fill(),fillRR(ctx,x+7,y+5,w-14,h*.4,r*.75,"rgba(255,255,255,0.17)");let cy=y+h/2,iconSize=this.round?h*.62:Math.min(h*.56,58);if(this.round||!this.label)this.icon&&icons[this.icon](ctx,x+w/2,cy,iconSize,"#fff",this.iconOn);else{let hasIcon=!!this.icon||this.ad,tw=textWidth(ctx,this.label,this.size),gap=14,iw=this.ad?h*.4/.74:iconSize,total=tw+(hasIcon?iw+gap:0),tx=x+(w-total)/2,ly=this.sub?cy-12:cy;hasIcon&&(this.ad?icons.video(ctx,tx+iw/2,ly,iw,"#fff"):icons[this.icon](ctx,tx+iw/2,ly,iw,"#fff",this.iconOn),tx+=iw+gap),text(ctx,this.label,tx,ly+1,{size:this.size,align:"left",shadow:"rgba(0,0,0,0.28)"}),this.sub&&text(ctx,this.sub,x+w/2,cy+26,{size:22,color:"rgba(255,255,255,0.85)",weight:"normal"})}if(this.badgeAd)fillRR(ctx,x+w-70+12,this.y-14,70,42,21,"#FF9F1C"),strokeRR(ctx,x+w-70+12,this.y-14,70,42,21,"#fff",3),icons.video(ctx,x+w-70/2+12,this.y+7,28,"#fff");else if(this.badge!==null&&this.badge!==void 0){let str2=String(this.badge),bw=Math.max(44,textWidth(ctx,str2,26)+22);fillRR(ctx,x+w-bw+12,this.y-14,bw,42,21,"#FF4D5E"),strokeRR(ctx,x+w-bw+12,this.y-14,bw,42,21,"#fff",3),text(ctx,str2,x+w-bw/2+12,this.y+8,{size:26})}ctx.globalAlpha=1}},UIGroup=class{constructor(app2){this.app=app2,this.items=[],this.active=null}add(b){return this.items.push(b),b}down(x,y){for(let i=this.items.length-1;i>=0;i--){let b=this.items[i];if(b.hit(x,y))return this.active=b,b.down=!0,!0}return!1}move(x,y){this.active&&(this.active.down=this.active.hit(x,y))}up(x,y){let b=this.active;if(!b)return!1;this.active=null;let inside=b.down&&b.hit(x,y);return b.down=!1,inside&&b.onTap&&(this.app.audio.play("click"),b.onTap(b)),!0}update(dt){for(let i=0;i<this.items.length;i++)this.items[i].update(dt)}draw(ctx,time){for(let i=0;i<this.items.length;i++)this.items[i].draw(ctx,time)}},Modal=class{constructor(app2,o={}){this.app=app2,this.w=o.w||630,this.h=o.h||620,this.title=o.title||"",this.titleColor=o.titleColor||UI.gold,this.x=(app2.W-this.w)/2,this.y=Math.max(app2.safeTop+30,(app2.H-this.h)/2-30),this.t=0,this.time=0,this.ui=new UIGroup(app2),this.onClose=o.onClose||null,o.closable!==!1&&(this.closeBtn=this.ui.add(new Button({x:this.x+this.w-78,y:this.y-14,w:76,h:76,round:!0,icon:"close",style:"red",onTap:()=>this.close()})))}close(){this.app.popModal(this),this.onClose&&this.onClose()}update(dt){this.t=Math.min(1,this.t+dt*5.5),this.time+=dt,this.ui.update(dt)}content(){}draw(ctx){let{app:app2,x,y,w,h}=this;ctx.fillStyle="rgba(30,6,4,"+(.78*this.t).toFixed(3)+")",ctx.fillRect(0,0,app2.W,app2.H);let k=.86+.14*ease.outBack(this.t),cx=x+w/2,cy=y+h/2;ctx.save(),ctx.translate(cx,cy),ctx.scale(k,k),ctx.translate(-cx,-cy),ctx.globalAlpha=Math.min(1,this.t*1.6),fillRR(ctx,x,y+10,w,h,42,"rgba(0,0,0,0.35)"),rr(ctx,x,y,w,h,42),ctx.fillStyle=vGrad(ctx,y,y+h,"#B23A2A",UI.panel),ctx.fill(),strokeRR(ctx,x+3,y+3,w-6,h-6,39,UI.panelEdge,6),ctx.globalAlpha=1,this.title&&text(ctx,this.title,cx,y+72,{size:56,color:this.titleColor,stroke:UI.ink,strokeWidth:10}),this.content(ctx),this.ui.draw(ctx,this.time),ctx.restore()}down(x,y){this.t>=1&&this.ui.down(x,y)}move(x,y){this.ui.move(x,y)}up(x,y){this.ui.up(x,y)}};function addToggles(modal,y){let app2=modal.app,s=app2.save.data.settings,cx=modal.x+modal.w/2,make=(dx,key,icon)=>{modal.ui.add(new Button({x:cx+dx-46,y,w:92,h:92,round:!0,icon,iconOn:s[key],style:s[key]?"green":"gray",onTap:b=>{s[key]=!s[key],b.style=s[key]?"green":"gray",b.iconOn=s[key],app2.save.commit(),key==="vibrate"&&s[key]&&app2.p.vibrate("medium")}}))};make(-96,"sfx","sound"),make(96,"vibrate","vibrate"),modal.toggleLabelY=y+132}function drawToggleLabels(ctx,modal){let cx=modal.x+modal.w/2,s=modal.app.save.data.settings;text(ctx,"\u97F3\u6548"+(s.sfx?"\u5F00":"\u5173"),cx-96,modal.toggleLabelY,{size:24,color:UI.dim,weight:"normal"}),text(ctx,"\u9707\u52A8"+(s.vibrate?"\u5F00":"\u5173"),cx+96,modal.toggleLabelY,{size:24,color:UI.dim,weight:"normal"})}var PauseModal=class extends Modal{constructor(app2,scene){super(app2,{w:600,h:690,title:"\u6682\u505C"});let x=this.x+90;this.ui.add(new Button({x,y:this.y+136,w:420,h:104,style:"gold",size:40,label:"\u7EE7\u7EED",onTap:()=>this.close()})),this.ui.add(new Button({x,y:this.y+262,w:420,h:96,style:"blue",size:36,icon:"retry",label:"\u91CD\u65B0\u5F00\u59CB",onTap:()=>scene.restart()})),this.ui.add(new Button({x,y:this.y+380,w:420,h:96,style:"gray",size:36,icon:"home",label:"\u8FD4\u56DE\u9996\u9875",onTap:()=>app2.goHome()})),addToggles(this,this.y+506)}content(ctx){drawToggleLabels(ctx,this)}},WinModal=class extends Modal{constructor(app2,scene,info){let lv=scene.level,daily=lv.mode==="daily";super(app2,{w:640,h:daily?730:830,title:"\u8FC7\u5173\uFF01",closable:!1}),this.scene=scene,this.info=info;let x=this.x+90,r={mode:lv.mode,level:lv.n,date:lv.date,title:info.title.name},baseY=this.y+440;daily?this.ui.add(new Button({x,y:baseY,w:460,h:112,style:"gold",size:42,icon:"home",label:"\u56DE\u5230\u9996\u9875",onTap:()=>app2.goHome()})):this.ui.add(new Button({x,y:baseY,w:460,h:112,style:"gold",size:44,glow:!0,label:"\u4E0B\u4E00\u5173",onTap:()=>app2.ads.maybeInterstitial().then(()=>app2.startLevel(lv.n+1))}));let rec=app2.p.recorder;rec&&rec.hasVideo()?this.ui.add(new Button({x,y:baseY+138,w:460,h:100,style:"blue",size:34,icon:"camera",label:"\u5206\u4EAB\u8FD9\u5C40\u5F55\u5C4F",onTap:()=>app2.share.shareVideo(r)})):this.ui.add(new Button({x,y:baseY+138,w:460,h:100,style:"blue",size:34,icon:"share",label:"\u53D1\u7ED9\u597D\u53CB\u6311\u6218",onTap:()=>app2.share.shareResult(r)})),daily||this.ui.add(new Button({x:this.x+170,y:baseY+262,w:300,h:80,style:"gray",size:30,icon:"home",label:"\u8FD4\u56DE\u9996\u9875",onTap:()=>app2.goHome()}))}content(ctx){let cx=this.x+this.w/2,scene=this.scene,g=scene.game,t=this.info.title,pop=Math.min(1,this.time/.35);text(ctx,"\u3010"+t.name+"\u3011",cx,this.y+184,{size:60+16*pop,stroke:UI.ink,strokeWidth:12}),text(ctx,t.desc,cx,this.y+256,{size:28,color:UI.dim,weight:"normal"});let sec=Math.round(g.elapsed),line2="\u62FC\u51FA "+g.formed.length+" \u4E2A\u5B57\u3000\u7528\u65F6 "+(sec>=60?Math.floor(sec/60)+" \u5206 ":"")+sec%60+" \u79D2";this.info.streak>1&&(line2+="\u3000\u8FDE\u7EED "+this.info.streak+" \u5929"),text(ctx,line2,cx,this.y+320,{size:26,color:UI.gold});let fresh=scene.newChars;if(fresh.length){let shown=fresh.slice(0,8).join(" ")+(fresh.length>8?" \u2026":"");text(ctx,"\u65B0\u6536\u5F55 "+fresh.length+" \u5B57\uFF1A"+shown,cx,this.y+372,{size:26,color:UI.ok})}else text(ctx,"\u5B57\u5E93\u5DF2\u6536\u5F55 "+Object.keys(this.app.save.data.chars).length+" \u4E2A\u5B57",cx,this.y+372,{size:26,color:UI.dim,weight:"normal"})}},FailModal=class extends Modal{constructor(app2,scene){let canRevive=scene.game.canRevive();super(app2,{w:620,h:canRevive?690:540,title:"\u724C\u69FD\u6EE1\u4E86",titleColor:UI.danger,closable:!1}),this.scene=scene;let x=this.x+80,y=this.y+220;if(canRevive){let isIos2=app2.p.name==="ios";this.ui.add(new Button({x,y,w:460,h:128,style:"gold",size:44,ad:!isIos2,icon:isIos2?"retry":null,glow:!0,label:isIos2?"\u7075\u611F\u7EED\u62FC":"\u590D\u6D3B",sub:"\u79FB\u51FA\u4E09\u5F20\uFF0C\u63A5\u7740\u62FC",onTap:()=>{app2.ads.rewarded().then(ok=>{!ok||app2.scene!==scene||(this.close(),scene.revive())})}})),y+=156}this.ui.add(new Button({x,y,w:460,h:100,style:"blue",size:36,icon:"retry",label:"\u91CD\u65B0\u5F00\u59CB",onTap:()=>scene.restart()})),this.ui.add(new Button({x,y:y+122,w:460,h:96,style:"gray",size:34,icon:"home",label:"\u8FD4\u56DE\u9996\u9875",onTap:()=>app2.goHome()}))}content(ctx){let cx=this.x+this.w/2,n=this.scene.game.remaining,tail=n<=24?"\uFF0C\u5DEE\u4E00\u70B9\u5C31\u8FC7\u4E86":"\uFF0C\u8FD9\u5173\u786E\u5B9E\u4E0D\u597D\u62FC";text(ctx,"\u8FD8\u5269 "+n+" \u5F20\u6CA1\u62FC"+tail,cx,this.y+156,{size:28,color:UI.dim,weight:"normal"})}},SettingsModal=class extends Modal{constructor(app2){super(app2,{w:560,h:500,title:"\u8BBE\u7F6E"}),addToggles(this,this.y+150)}content(ctx){drawToggleLabels(ctx,this);let cx=this.x+this.w/2;text(ctx,GAME.name+"\u3000v"+GAME.version,cx,this.y+372,{size:24,color:UI.dim,weight:"normal"}),text(ctx,"\u9002\u9F84\u63D0\u793A\uFF1A8 \u5C81\u4EE5\u4E0A\u3000\u672C\u6E38\u620F\u4E0D\u6536\u96C6\u4EFB\u4F55\u4E2A\u4EBA\u4FE1\u606F",cx,this.y+416,{size:20,color:UI.dim,weight:"normal"}),GAME.copyrightNo&&text(ctx,"\u8457\u4F5C\u6743\u767B\u8BB0\u53F7\uFF1A"+GAME.copyrightNo,cx,this.y+452,{size:20,color:UI.dim,weight:"normal"})}},HelpModal=class extends Modal{constructor(app2){super(app2,{w:670,h:940,title:"\u600E\u4E48\u73A9"}),this.ui.add(new Button({x:this.x+155,y:this.y+800,w:360,h:100,style:"gold",size:40,label:"\u77E5\u9053\u4E86",onTap:()=>this.close()}))}content(ctx){let atlas=this.app.atlas,left=this.x+50,o={size:28,align:"left",weight:"normal"},y=this.y+150;for(let l of["\u70B9\u6CA1\u88AB\u538B\u4F4F\u7684\u724C\uFF0C\u5B83\u4F1A\u8FDB\u5230\u4E0B\u9762\u7684\u724C\u69FD\u3002","\u724C\u69FD\u91CC\u51D1\u9F50\u4E00\u4E2A\u5B57\u7684\u5168\u90E8\u90E8\u4EF6\uFF0C\u5C31\u62FC\u6210\u8FD9\u4E2A\u5B57\uFF1A"])text(ctx,l,left,y,o),y+=42;y+=22;let row=(parts,ch)=>{let x=left+20;parts.forEach((p,i)=>{atlas.draw(ctx,p,x,y,74,80),x+=82,text(ctx,i===parts.length-1?"=":"+",x+10,y+42,{size:40,color:UI.gold}),x+=32}),atlas.drawGlyph(ctx,ch,TILE_COLORS.RED,x+6,y,74,80);let en=entryOf(ch);text(ctx,en.p+"\u3000"+en.w,x+100,y+42,{size:26,align:"left",color:UI.dim,weight:"normal"}),y+=112};row(["\u6728","\u6728"],"\u6797"),row(["\u6C35","\u6BCF"],"\u6D77"),row(["\u79BE","\u706B","\u5FC3"],"\u6101");let tips=["\u9876\u4E0A\u5199\u7740\u672C\u5173\u8981\u62FC\u54EA\u4E9B\u5B57\uFF0C\u70B9\u4E00\u4E0B\u80FD\u770B\u5B83\u7684\u62C6\u6CD5\u3002","\u724C\u69FD\u653E\u6EE1 7 \u5F20\u8FD8\u62FC\u4E0D\u51FA\u5B57\uFF0C\u5C31\u8F93\u4E86\u3002","\u6240\u6709\u724C\u90FD\u62FC\u5B8C\u5C31\u8FC7\u5173\uFF0C\u62FC\u8FC7\u7684\u5B57\u4F1A\u6536\u8FDB\u5B57\u5E93"];for(let tip of tips){for(let l of wrapText(ctx,"\xB7 "+tip,this.w-100,28,"normal"))text(ctx,l,left,y,o),y+=42;y+=6}}},PAGE=35,CollectionModal=class extends Modal{constructor(app2){super(app2,{w:690,h:1e3,title:"\u6211\u7684\u5B57\u5E93"});let chars=app2.save.data.chars;this.list=DICT.filter(en=>chars[en.c]>0),this.page=0,this.pages=Math.max(1,Math.ceil(this.list.length/PAGE));let by=this.y+this.h-128;this.prev=this.ui.add(new Button({x:this.x+50,y:by,w:150,h:84,style:"gray",size:30,label:"\u4E0A\u4E00\u9875",onTap:()=>this._go(-1)})),this.next=this.ui.add(new Button({x:this.x+this.w-200,y:by,w:150,h:84,style:"gray",size:30,label:"\u4E0B\u4E00\u9875",onTap:()=>this._go(1)})),this._sync()}_go(d){this.page=Math.max(0,Math.min(this.pages-1,this.page+d)),this._sync()}_sync(){this.prev.enabled=this.page>0,this.next.enabled=this.page<this.pages-1}_cell(i){let col=i%7,row=Math.floor(i/7);return{x:this.x+45+col*88,y:this.y+190+row*118,w:76,h:76}}down(x,y){super.down(x,y),this.list.slice(this.page*PAGE,this.page*PAGE+PAGE).forEach((en,i)=>{let c=this._cell(i);x>=c.x&&x<=c.x+c.w&&y>=c.y&&y<=c.y+c.h+30&&this.app.toast(en.c+"\uFF08"+en.p+"\uFF09"+en.w+"\u3000= "+en.parts.join(" + "))})}content(ctx){let atlas=this.app.atlas,cx=this.x+this.w/2;if(text(ctx,"\u5DF2\u6536\u5F55 "+this.list.length+" / "+DICT.length+" \u4E2A\u5B57",cx,this.y+132,{size:28,color:UI.gold}),this.list.length===0){text(ctx,"\u8FD8\u6CA1\u6709\u62FC\u51FA\u8FC7\u5B57\uFF0C\u5FEB\u53BB\u95EF\u5173\u5427",cx,this.y+400,{size:30,color:UI.dim,weight:"normal"});return}this.list.slice(this.page*PAGE,this.page*PAGE+PAGE).forEach((en,i)=>{let c=this._cell(i);atlas.drawGlyph(ctx,en.c,TILE_COLORS.RED,c.x,c.y,c.w,c.h),text(ctx,en.p,c.x+c.w/2,c.y+c.h+22,{size:20,color:UI.dim,weight:"normal"})}),text(ctx,this.page+1+" / "+this.pages,cx,this.y+this.h-86,{size:26,color:UI.dim})}},SidebarModal=class extends Modal{constructor(app2){super(app2,{w:650,h:760,title:"\u4FA7\u8FB9\u680F\u798F\u5229"}),this.btn=this.ui.add(new Button({x:this.x+95,y:this.y+600,w:460,h:112,size:40,onTap:()=>this._tap()})),this._sync()}_state(){let app2=this.app;return app2.save.data.gift.sidebar===app2.today()?"claimed":app2.p.sidebar&&app2.p.sidebar.fromSidebar()?"ready":"go"}_sync(){let st=this._state();this.btn.label=st==="claimed"?"\u4ECA\u5929\u5DF2\u9886\u53D6":st==="ready"?"\u7ACB\u5373\u9886\u5956":"\u53BB\u9996\u9875\u4FA7\u8FB9\u680F",this.btn.style=st==="claimed"?"gray":st==="ready"?"gold":"blue",this.btn.enabled=st!=="claimed",this.btn.glow=st==="ready"}_tap(){let app2=this.app,st=this._state();st==="ready"?claimGift(app2.save.data,"sidebar",app2.today())&&(app2.save.commit(),app2.audio.play("reward"),app2.toast("\u9886\u53D6\u6210\u529F\uFF1A\u63D0\u793A\u3001\u64A4\u56DE\u3001\u6D17\u724C\u5404 +1")):st==="go"&&app2.p.sidebar&&app2.p.sidebar.go()}update(dt){super.update(dt),this._sync()}content(ctx){let cx=this.x+this.w/2,left=this.x+70;text(ctx,"\u6BCF\u5929\u4ECE\u6296\u97F3\u9996\u9875\u4FA7\u8FB9\u680F\u8FDB\u5165\u6E38\u620F\uFF0C\u53EF\u9886\uFF1A",cx,this.y+150,{size:28,weight:"normal"}),text(ctx,"\u63D0\u793A\u3001\u64A4\u56DE\u3001\u6D17\u724C \u5404 1 \u4E2A",cx,this.y+206,{size:34,color:UI.gold}),["\u2460 \u70B9\u4E0B\u9762\u7684\u6309\u94AE\uFF0C\u56DE\u5230\u6296\u97F3\u9996\u9875","\u2461 \u70B9\u5DE6\u4E0A\u89D2\uFF0C\u6253\u5F00\u4FA7\u8FB9\u680F","\u2462 \u5728\u4FA7\u8FB9\u680F\u91CC\u70B9\u300C"+GAME.name+"\u300D\u8FDB\u5165\u6E38\u620F",'\u2463 \u56DE\u5230\u8FD9\u91CC\uFF0C\u70B9"\u7ACB\u5373\u9886\u5956"'].forEach((s,i)=>{text(ctx,s,left,this.y+290+i*62,{size:28,align:"left",color:UI.dim,weight:"normal"})})}};var HomeScene=class{constructor(app2){this.app=app2,this.ui=new UIGroup(app2),this.time=0,this.challenge=null}enter(){let app2=this.app,save=app2.save.data,cx=app2.W/2,today=app2.today();claimGift(save,"login",today)&&(app2.save.commit(),app2.toast("\u6BCF\u65E5\u793C\u5305\uFF1A\u63D0\u793A\u3001\u64A4\u56DE\u3001\u6D17\u724C\u5404 +1"));let q=app2.p.lifecycle.launchQuery||{};if(q.t&&!app2.challengeShown){app2.challengeShown=!0;let title="";try{title=decodeURIComponent(q.t)}catch(e){title=""}title=title.slice(0,8),q.m==="daily"?this.challenge="\u597D\u53CB\u4ECA\u5929\u7684\u6BCF\u65E5\u4E00\u9898\u62FC\u51FA\u4E86\u3010"+title+"\u3011\uFF0C\u540C\u4E00\u9898\u7B49\u4F60\u6765":Number(q.l)>0&&(this.challenge="\u597D\u53CB\u7B2C "+Math.floor(Number(q.l))+" \u5173\u62FC\u51FA\u4E86\u3010"+title+"\u3011")}let mid=app2.H*.56,next=levelConfig(save.level),tag=next.kind==="hard"?" \xB7 \u56F0\u96BE\u5173":next.theme?" \xB7 "+next.title:"";this.ui.add(new Button({x:cx-230,y:mid-70,w:460,h:128,style:"gold",size:48,glow:!0,label:"\u5F00\u59CB\u6E38\u620F",sub:"\u7B2C "+save.level+" \u5173"+tag,onTap:()=>app2.startLevel(save.level)}));let dailyDone=save.daily.won&&save.daily.date===today;this.ui.add(new Button({x:cx-230,y:mid+96,w:460,h:112,style:"blue",size:42,icon:"calendar",label:"\u6BCF\u65E5\u4E00\u9898",sub:dailyDone?"\u4ECA\u5929\u5DF2\u8FC7 \xB7 \u8FDE\u7EED "+save.daily.streak+" \u5929":"\u5168\u56FD\u540C\u4E00\u9898\uFF0C\u6BCF\u5929\u4E00\u5C40",onTap:()=>app2.startDaily()}));let row=[{icon:"gear",style:"gray",onTap:()=>app2.pushModal(new SettingsModal(app2))},{icon:"help",style:"gray",onTap:()=>app2.pushModal(new HelpModal(app2))},{icon:"book",style:"blue",onTap:()=>app2.pushModal(new CollectionModal(app2))},{icon:"share",style:"green",onTap:()=>app2.share.shareResult({mode:"level",level:Math.max(1,save.level-1),title:"\u91D1\u699C\u9898\u540D"})}],y=mid+260,place=()=>{let n=row.length,step=124;row.forEach((r,i)=>{r.btn||(r.btn=this.ui.add(new Button(__spreadValues({w:92,h:92,round:!0},r)))),r.btn.x=cx-(n-1)*step/2+i*step-46,r.btn.y=y})};place();let sidebar=app2.p.sidebar;sidebar&&sidebar.check().then(ok=>{!ok||app2.scene!==this||(row.push({icon:"gift",style:"orange",glow:save.gift.sidebar!==today,onTap:()=>app2.pushModal(new SidebarModal(app2))}),place())}),app2.ads.banner(!0)}exit(){this.app.ads.banner(!1)}busy(){return!0}update(dt){this.time+=dt,this.ui.update(dt)}draw(ctx){let{app:app2}=this,cx=app2.W/2,top=Math.max(app2.safeTop,app2.menu?app2.menu.bottom:0),logoY=top+(app2.H*.56-70-top)*.3;if(drawLogo(ctx,app2,cx,logoY+Math.sin(this.time*1.6)*5,132),text(ctx,GAME.slogan,cx,logoY+232,{size:32,color:UI.dim}),this.challenge){let y=app2.H*.56-122;fillRR(ctx,60,y-30,app2.W-120,60,30,"rgba(0,0,0,0.3)"),strokeRR(ctx,60,y-30,app2.W-120,60,30,UI.gold,2),text(ctx,this.challenge,cx,y,{size:26,color:UI.gold})}this.ui.draw(ctx,this.time);let foot=GAME.copyrightNo?"\u767B\u8BB0\u53F7\uFF1A"+GAME.copyrightNo+"\u3000":"";text(ctx,foot+"v"+GAME.version,cx,app2.H-app2.safeBottom-150,{size:20,color:"rgba(255,220,207,0.6)",weight:"normal"})}down(x,y){this.ui.down(x,y)}move(x,y){this.ui.move(x,y)}up(x,y){this.ui.up(x,y)}};var REVIVE_TAKE=3,Session=class{constructor(cfg,built){this.cfg=cfg;let b=built||buildLevel(cfg);this.tiles=b.tiles.map((t,id)=>({id,comp:t.comp,x:t.x,y:t.y,z:t.z,state:"board"})),this.targets=b.targets.map(t=>({c:t.c,need:t.need,got:0})),this.partsOf=new Map,this.owner=new Map;for(let t of this.targets){let parts=entryOf(t.c).parts;this.partsOf.set(t.c,parts);for(let p of parts)this.owner.set(p,t.c)}let n=this.tiles.length;this.under=this.tiles.map(()=>[]),this.load=new Array(n).fill(0);for(let i=0;i<n;i++)for(let j=0;j<n;j++)covers(this.tiles[i],this.tiles[j])&&(this.under[i].push(j),this.load[j]++);this.bar=[],this.held=[],this.formed=[],this.phase="playing",this.picks=0,this.elapsed=0,this.revived=!1,this.history=[],this.gone=0,this.rng=new RNG((cfg.seed^625341585)>>>0),this.events=[]}get remaining(){return this.tiles.length-this.gone}isFree(id){let t=this.tiles[id];return!!t&&t.state==="board"&&this.load[id]===0}isPickable(id){let t=this.tiles[id];return this.phase==="playing"&&!!t&&(this.isFree(id)||t.state==="held")}_leaveBoard(id){for(let u of this.under[id])this.load[u]--}_returnBoard(id){for(let u of this.under[id])this.load[u]++}_insert(id){let c=this.owner.get(this.tiles[id].comp),at=this.bar.length;for(let i=this.bar.length-1;i>=0;i--)if(this.owner.get(this.tiles[this.bar[i]].comp)===c){at=i+1;break}return this.bar.splice(at,0,id),this.tiles[id].state="bar",at}_tryForm(c){let tg=this.targets.find(t=>t.c===c);if(!tg||tg.got>=tg.need)return null;let parts=this.partsOf.get(c),inBar=this.bar.filter(id=>this.owner.get(this.tiles[id].comp)===c);if(!containsAll(inBar.map(id=>this.tiles[id].comp),parts))return null;let ids=[];for(let p of parts){let id=inBar.find(x=>this.tiles[x].comp===p&&!ids.includes(x));ids.push(id)}let index=this.bar.indexOf(ids[0]);this.bar=this.bar.filter(id=>!ids.includes(id));for(let id of ids)this.tiles[id].state="gone";return this.gone+=ids.length,tg.got++,this.formed.push(c),this.history.length=0,this.events.push({type:"form",c,ids,index}),ids}pick(id){if(!this.isPickable(id))return!1;let t=this.tiles[id],from="board",holdIndex=-1;t.state==="held"?(from="held",holdIndex=this.held.indexOf(id),this.held.splice(holdIndex,1)):this._leaveBoard(id);let index=this._insert(id);return this.picks++,this.events.push({type:"pick",id,from,index}),this.history.push({id,from,holdIndex}),this._tryForm(this.owner.get(t.comp)),this._checkEnd(),!0}_checkEnd(){this.gone===this.tiles.length?(this.phase="won",this.events.push({type:"win"})):this.bar.length>=BAR_SIZE&&(this.phase="failed",this.events.push({type:"fail"}))}canUndo(){return this.phase==="playing"&&this.history.length>0}undo(){if(!this.canUndo())return!1;let{id,from,holdIndex}=this.history.pop();return this.bar.splice(this.bar.indexOf(id),1),from==="board"?(this.tiles[id].state="board",this._returnBoard(id)):(this.tiles[id].state="held",this.held.splice(Math.min(holdIndex,this.held.length),0,id)),this.events.push({type:"undo",id,to:from}),!0}canRevive(){return this.phase==="failed"&&!this.revived&&this.bar.length>0}revive(){if(!this.canRevive())return!1;let ids=this.bar.splice(0,REVIVE_TAKE);for(let id of ids)this.tiles[id].state="held",this.held.push(id);return this.revived=!0,this.history.length=0,this.phase="playing",this.events.push({type:"revive",ids}),!0}hint(){if(this.phase!=="playing")return null;let barTiles=this.bar.map(id=>this.tiles[id]),heldTiles=this.held.map(id=>this.tiles[id]),freeTiles=this.tiles.filter(t=>this.isFree(t.id)),best=null;for(let tg of this.targets){if(tg.got>=tg.need)continue;let parts=this.partsOf.get(tg.c),used=new Set,fromBar=0,ok=!0;for(let p of parts){let t=barTiles.find(x=>x.comp===p&&!used.has(x.id));if(t?fromBar++:t=heldTiles.find(x=>x.comp===p&&!used.has(x.id))||freeTiles.find(x=>x.comp===p&&!used.has(x.id)),!t){ok=!1;break}used.add(t.id)}if(!ok)continue;let toPick=parts.length-fromBar;if(this.bar.length+toPick>BAR_SIZE)continue;let score=fromBar*10-toPick;(!best||score>best.score)&&(best={c:tg.c,ids:[...used],score})}return best?{c:best.c,ids:best.ids}:null}shuffle(){if(this.phase!=="playing")return!1;let board=this.tiles.filter(t=>t.state==="board");if(board.length<2)return!1;let comps=this.rng.shuffle(board.map(t=>t.comp));return board.forEach((t,i)=>{t.comp=comps[i]}),this._ensureMove(board),this.events.push({type:"shuffle"}),!0}_ensureMove(board){let free=board.filter(t=>this.load[t.id]===0),order=[];for(let id of this.bar){let c=this.owner.get(this.tiles[id].comp);order.includes(c)||order.push(c)}for(let tg of this.targets)order.includes(tg.c)||order.push(tg.c);for(let c of order){let tg=this.targets.find(t=>t.c===c);if(!tg||tg.got>=tg.need)continue;let avail=this.bar.map(id=>this.tiles[id].comp),held=this.held.map(id=>this.tiles[id].comp),missing=[],toPick=0;for(let p of this.partsOf.get(c)){let i=avail.indexOf(p);if(i>=0){avail.splice(i,1);continue}toPick++;let h=held.indexOf(p);h>=0?held.splice(h,1):missing.push(p)}if(this.bar.length+toPick>BAR_SIZE||missing.length>free.length)continue;let used=new Set,ok=!0;for(let p of missing){let f=free.find(t=>!used.has(t.id)&&t.comp===p);if(!f){f=free.find(t=>!used.has(t.id));let g=board.find(t=>t.comp===p&&!used.has(t.id)&&t!==f);if(!f||!g){ok=!1;break}g.comp=f.comp,f.comp=p}used.add(f.id)}if(ok)return!0}return!1}update(dt){this.phase==="playing"&&(this.elapsed+=dt)}takeEvents(){let ev=this.events;return this.events=[],ev}};function winTitle(s){return s.revived?{name:"\u8D77\u6B7B\u56DE\u751F",desc:"\u724C\u69FD\u90FD\u6EE1\u4E86\uFF0C\u8FD8\u80FD\u7FFB\u76D8"}:s.firstTry&&s.props===0?{name:"\u4E00\u5B57\u5343\u91D1",desc:"\u7B2C\u4E00\u6B21\u3001\u4E0D\u7528\u9053\u5177\uFF0C\u76F4\u63A5\u901A\u5173"}:s.maxBar>=6?{name:"\u7EDD\u5904\u9022\u751F",desc:"\u53EA\u5DEE\u4E00\u683C\u5C31\u8F93\uFF0C\u786C\u662F\u62FC\u56DE\u6765\u4E86"}:s.props===0?{name:"\u5B57\u5B57\u73E0\u7391",desc:"\u4E00\u4E2A\u9053\u5177\u90FD\u6CA1\u7528"}:s.seconds<s.tiles*1.5?{name:"\u4E00\u6325\u800C\u5C31",desc:"\u4E0B\u7B14\u5982\u98DE\uFF0C\u62FC\u5F97\u98DE\u5FEB"}:{name:"\u91D1\u699C\u9898\u540D",desc:"\u7A33\u7A33\u5F53\u5F53\uFF0C\u8FC7\u5173"}}var FLY=.16,DIE=.32,BAR_W=90,BAR_H=98,BAR_GAP=6,HOLD_W=66,HOLD_H=72,K=1.08,HINT_TIME=6,PROPS2=[{name:"hint",label:"\u63D0\u793A",icon:"bulb",style:"gold"},{name:"undo",label:"\u64A4\u56DE",icon:"undo",style:"green"},{name:"shuffle",label:"\u6D17\u724C",icon:"refresh",style:"orange"}],TIPS={1:"\u70B9\u6CA1\u88AB\u538B\u4F4F\u7684\u724C\uFF0C\u51D1\u9F50\u4E00\u4E2A\u5B57\u7684\u90E8\u4EF6\u5C31\u62FC\u6210\u5B57",2:"\u7167\u7740\u4E0A\u9762\u7684\u5B57\u627E\u90E8\u4EF6\uFF1A\u300C\u53C8\u300D+\u300C\u53C8\u300D=\u300C\u53CC\u300D",3:"\u300C\u68EE\u300D\u8981\u4E09\u4E2A\u300C\u6728\u300D\uFF0C\u4E09\u5757\u90FD\u51D1\u9F50\u624D\u7B97",4:"\u504F\u65C1\u4E5F\u662F\u90E8\u4EF6\uFF1A\u300C\u6C35\u300D+\u300C\u6BCF\u300D=\u300C\u6D77\u300D"},BADGE={hard:"\u56F0\u96BE",relief:"\u8F7B\u677E"},PlayScene=class{constructor(app2,cfg){this.app=app2,this.level=cfg,this.built=buildLevel(cfg),this.game=new Session(cfg,this.built),this.tiles=this.game.tiles.slice().sort((a,b)=>a.z-b.z||a.y-b.y||a.x-b.x),this.key=cfg.mode==="daily"?"daily-"+cfg.date:"level-"+cfg.n,this.tutorial=cfg.mode==="level"&&cfg.n===1,this.tip=cfg.mode==="level"&&TIPS[cfg.n]||"",this.ui=new UIGroup(app2),this.propBtns={},this.vbar=[],this.vhold=[],this.returning=[],this.forms=[],this.floaters=[],this.sparks=[],this.pulse=new Map,this.hintIds=null,this.hintT=0,this.time=0,this.intro=0,this.shuffleT=0,this.shake=null,this.endT=0,this.ended=null,this.activeUntil=2,this.attempt=1,this.propsUsed=0,this.maxBar=0,this.newChars=[]}enter(){let app2=this.app;this.attempt=noteAttempt(app2.save.data,this.key),app2.save.data.stats.games++,app2.save.commit(),app2.atlas.clear(),this._layout(),this.ui.add(new Button({x:22,y:this.hudY+(this.hudH-68)/2,w:68,h:68,round:!0,icon:"pause",style:"gray",onTap:()=>app2.pushModal(new PauseModal(app2,this))})),PROPS2.forEach((p,i)=>{this.propBtns[p.name]=this.ui.add(new Button({x:31+i*235,y:this.propsY,w:218,h:88,size:34,label:p.label,icon:p.icon,style:p.style,onTap:()=>this._prop(p.name)}))}),this._refresh(),app2.p.recorder&&app2.p.recorder.start()}exit(){let rec=this.app.p.recorder;rec&&rec.stop(),this.app.save.commit()}restart(){this.level.mode==="daily"?this.app.startDaily():this.app.startLevel(this.level.n)}_layout(){let app2=this.app,g=this.game,menu=app2.menu;this.hudY=menu?menu.top:app2.safeTop+12,this.hudH=Math.max(64,menu?menu.bottom-menu.top:64);let n=g.targets.length,rows=n>7?2:1,per=Math.ceil(n/rows),cw=rows===1?app2.H<1450?80:88:app2.H<1450?64:78,gap=10,top=this.hudY+this.hudH+22;this.cards=g.targets.map((t,i)=>{let r=Math.floor(i/per),cnt=r===rows-1?n-per*(rows-1):per,x02=(app2.W-(cnt*(cw+gap)-gap))/2;return{t,x:x02+i%per*(cw+gap),y:top+r*(cw+30+gap),w:cw,h:cw}});let y=top+rows*(cw+30+gap)-gap;this.tip&&(this.tipY=y+30,y+=60);let boardTop=y+18,bottom=app2.H-app2.safeBottom-22;this.propsY=bottom-98,this.barY=this.propsY-22-140,this.barTileY=this.barY+(140-BAR_H-tileDepth(BAR_H))/2,this.holdY=this.barY-12-HOLD_H-tileDepth(HOLD_H);let boardBottom=this.holdY-10,x0=1/0,x1=-1/0,y0=1/0,y1=-1/0,maxZ=0;for(let t of g.tiles)x0=Math.min(x0,t.x),x1=Math.max(x1,t.x+2),y0=Math.min(y0,t.y),y1=Math.max(y1,t.y+2),maxZ=Math.max(maxZ,t.z);let cols=(x1-x0)/2,rowsN=(y1-y0)/2,availW=app2.W-36,availH=Math.max(200,boardBottom-boardTop),tw=Math.floor(Math.min(availW/cols,availH/(rowsN*K+(maxZ+1)*K*.1),128));this.tw=tw,this.th=Math.round(tw*K),this.lift=tileDepth(this.th);let bw=cols*tw,bh=rowsN*this.th+(maxZ+1)*this.lift;this.ox=Math.round((app2.W-bw)/2-x0*tw/2),this.oy=Math.round(boardTop+(availH-bh)/2+maxZ*this.lift-y0*this.th/2)}_rect(t){return{x:this.ox+t.x*this.tw/2,y:this.oy+t.y*this.th/2-t.z*this.lift}}_slotX(i,n){let step=BAR_W+BAR_GAP,x0=(this.app.W-(BAR_SIZE*step-BAR_GAP))/2;return n<=BAR_SIZE?x0+i*step:x0+i*((BAR_SIZE-1)*step)/(n-1)}_holdX(i,n){let step=HOLD_W+8;return this.app.W/2-(n*step-8)/2+i*step}down(x,y){if(this.ui.down(x,y))return;let g=this.game;if(g.phase!=="playing")return;this.activeUntil=this.time+1.5;let hd=tileDepth(HOLD_H);for(let v of this.vhold)if(x>=v.x-4&&x<=v.x+HOLD_W+4&&y>=v.y-6&&y<=v.y+HOLD_H+hd+6){this._pick(v.id);return}for(let c of this.cards)if(x>=c.x&&x<=c.x+c.w&&y>=c.y&&y<=c.y+c.h+26){let e=entryOf(c.t.c);this.app.toast(c.t.c+"\uFF08"+e.p+"\uFF09= "+e.parts.join(" + "));return}for(let i=this.tiles.length-1;i>=0;i--){let t=this.tiles[i];if(t.state!=="board")continue;let r=this._rect(t);if(!(x<r.x||x>r.x+this.tw||y<r.y||y>r.y+this.th+this.lift)){g.isFree(t.id)?this._pick(t.id):(this.shake={id:t.id,t:0},this.app.audio.play("deny"));return}}}move(x,y){this.ui.move(x,y)}up(x,y){this.ui.up(x,y)}_pick(id){this.game.pick(id)&&this._drain()}_prop(name){let app2=this.app,g=this.game;if(name==="hint"&&!g.hint()){app2.toast("\u73B0\u5728\u6CA1\u6709\u80FD\u76F4\u63A5\u62FC\u6210\u7684\u5B57\uFF0C\u5148\u6D17\u4E2A\u724C\u5427");return}let run=()=>{if(name==="hint"){let h=g.hint();if(!h)return;this.hintIds=h.ids,this.hintT=HINT_TIME,app2.audio.play("hint"),app2.toast("\u8BD5\u8BD5\u62FC\u300C"+h.c+"\u300D")}else name==="undo"?g.undo():g.shuffle();this.propsUsed++,this._drain()};if(useProp(app2.save.data,name)){app2.save.commit(),run();return}app2.ads.rewarded().then(ok=>{!ok||app2.scene!==this||(app2.audio.play("reward"),run())})}revive(){this.game.revive()&&(this.ended=null,this.endT=0,this.app.p.recorder&&this.app.p.recorder.start(),this._drain())}_refresh(){let g=this.game,inv=this.app.save.data.props,isIos2=this.app.p.name==="ios",playing=g.phase==="playing",can={hint:playing,undo:g.canUndo(),shuffle:playing&&g.tiles.some(t=>t.state==="board")};for(let p of PROPS2){let b=this.propBtns[p.name];b.enabled=can[p.name],b.badge=inv[p.name]>0?inv[p.name]:isIos2?"\u2726":null,b.ad=!isIos2&&inv[p.name]===0}}_drain(){let app2=this.app,g=this.game;this.activeUntil=this.time+1.5;for(let ev of g.takeEvents())if(ev.type==="pick"){let t=g.tiles[ev.id],from,hi=this.vhold.findIndex(v=>v.id===t.id);if(hi>=0){let v=this.vhold.splice(hi,1)[0];from={x:v.x,y:v.y,w:HOLD_W,h:HOLD_H}}else{let r=this._rect(t);from={x:r.x,y:r.y,w:this.tw,h:this.th}}let vi=0,alive=0;for(;vi<this.vbar.length&&alive<ev.index;)this.vbar[vi].form||alive++,vi++;this.vbar.splice(vi,0,{id:t.id,comp:t.comp,from,fly:0,x:from.x,y:from.y,w:from.w,h:from.h,form:null}),this.hintIds&&!this.hintIds.includes(t.id)&&(this.hintIds=null),app2.audio.play("pick"),app2.vibrate("light")}else if(ev.type==="form"){let m={c:ev.c,ids:ev.ids,delay:FLY+.04,t:0,fired:!1};for(let v of this.vbar)m.ids.indexOf(v.id)>=0&&(v.form=m);this.forms.push(m),this.hintIds&&ev.ids.some(id=>this.hintIds.includes(id))&&(this.hintIds=null)}else if(ev.type==="undo"){let i=this.vbar.findIndex(v2=>v2.id===ev.id),v=i>=0?this.vbar.splice(i,1)[0]:null;v&&ev.to==="board"?this.returning.push({id:v.id,comp:v.comp,x0:v.x,y0:v.y,t:0}):v&&this.vhold.push({id:v.id,comp:v.comp,x:v.x,y:v.y}),app2.audio.play("undo")}else if(ev.type==="revive"){for(let id of ev.ids){let i=this.vbar.findIndex(v=>v.id===id);if(i>=0){let v=this.vbar.splice(i,1)[0];this.vhold.push({id:v.id,comp:v.comp,x:v.x,y:v.y})}}app2.audio.play("undo")}else ev.type==="shuffle"?(this.shuffleT=1,this.hintIds=null,app2.audio.play("shuffle"),app2.vibrate("medium")):(ev.type==="win"||ev.type==="fail")&&(this.ended=ev.type==="win"?"won":"lost",this.endT=ev.type==="win"?.9:.6);g.bar.length>this.maxBar&&(this.maxBar=g.bar.length);let order=g.held;this.vhold.sort((a,b)=>order.indexOf(a.id)-order.indexOf(b.id)),this._refresh()}_formFx(m){let app2=this.app,cx=0,n=0;for(let v of this.vbar)v.form===m&&(cx+=v.x+v.w/2,n++);cx=n?cx/n:app2.W/2;let cy=this.barTileY+BAR_H/2,e=entryOf(m.c),isNew=collectChar(app2.save.data,m.c);isNew&&this.newChars.push(m.c),this.floaters.push({c:m.c,sub:e.p+" \xB7 "+e.w,isNew,x:Math.max(130,Math.min(app2.W-130,cx)),y:this.barY-90,t:0});for(let i=0;i<18;i++){let a=Math.PI*2*i/18+Math.random()*.4,sp=260+Math.random()*320;this.sparks.push({x:cx,y:cy,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp-180,t:0,c:i%3===0?"#fff":UI.gold})}this.pulse.set(m.c,1),app2.audio.play("form"),app2.vibrate("medium")}_win(){let app2=this.app,g=this.game,lv=this.level,save=app2.save.data,title=winTitle({firstTry:this.attempt===1,props:this.propsUsed,revived:g.revived,maxBar:this.maxBar,seconds:g.elapsed,tiles:g.tiles.length}),streak=0;lv.mode==="daily"?streak=recordDailyWin(save,lv.date).streak:save.level===lv.n&&(save.level=lv.n+1),save.stats.wins++,save.tries={key:"",n:0},app2.save.commit(),app2.audio.play("win"),app2.vibrate("heavy");let open=()=>{app2.scene===this&&app2.pushModal(new WinModal(app2,this,{title,streak}))};app2.p.recorder?app2.p.recorder.stop().then(open):open()}_fail(){let app2=this.app;app2.save.commit(),app2.audio.play("lose"),app2.vibrate("heavy"),app2.p.recorder&&app2.p.recorder.stop(),app2.pushModal(new FailModal(app2,this))}busy(){return this.time<this.activeUntil||this.tutorial||this.endT>0||this.hintT>0||this.game.bar.length>=BAR_SIZE-1}update(dt){this.time+=dt,this.ui.update(dt),this.app.modals.length===0&&this.game.update(dt),this.intro<1&&(this.intro=Math.min(1,this.intro+dt/.45)),this.shuffleT>0&&(this.shuffleT=Math.max(0,this.shuffleT-dt/.35)),this.hintT>0&&(this.hintT=Math.max(0,this.hintT-dt),this.hintT===0&&(this.hintIds=null)),this.shake&&(this.shake.t+=dt,this.shake.t>.28&&(this.shake=null));for(let[c,v]of this.pulse){let nv=v-dt/.5;nv<=0?this.pulse.delete(c):this.pulse.set(c,nv)}let n=this.vbar.length;for(let i=0;i<n;i++){let v=this.vbar[i],tx=this._slotX(i,n);if(v.fly<1){v.fly=Math.min(1,v.fly+dt/FLY);let k=ease.outCubic(v.fly);v.x=v.from.x+(tx-v.from.x)*k,v.y=v.from.y+(this.barTileY-v.from.y)*k,v.w=v.from.w+(BAR_W-v.from.w)*k,v.h=v.from.h+(BAR_H-v.from.h)*k}else v.x+=(tx-v.x)*Math.min(1,dt*20),v.y=this.barTileY,v.w=BAR_W,v.h=BAR_H}for(let i=this.forms.length-1;i>=0;i--){let m=this.forms[i];m.delay-=dt,!(m.delay>0)&&(m.fired||(m.fired=!0,this._formFx(m)),m.t+=dt/DIE,m.t>=1&&(this.vbar=this.vbar.filter(v=>v.form!==m),this.forms.splice(i,1)))}let hn=this.vhold.length;for(let i=0;i<hn;i++){let v=this.vhold[i],k=Math.min(1,dt*16);v.x+=(this._holdX(i,hn)-v.x)*k,v.y+=(this.holdY-v.y)*k}for(let i=this.returning.length-1;i>=0;i--)this.returning[i].t+=dt/.18,this.returning[i].t>=1&&this.returning.splice(i,1);for(let i=this.floaters.length-1;i>=0;i--)this.floaters[i].t+=dt/1.1,this.floaters[i].t>=1&&this.floaters.splice(i,1);for(let i=this.sparks.length-1;i>=0;i--){let s=this.sparks[i];s.t+=dt/.6,s.vy+=1400*dt,s.x+=s.vx*dt,s.y+=s.vy*dt,s.t>=1&&this.sparks.splice(i,1)}this.endT>0&&(this.endT-=dt,this.endT<=0&&(this.ended==="won"?this._win():this.ended==="lost"&&this._fail()))}draw(ctx){let app2=this.app,g=this.game,lv=this.level,atlas=app2.atlas,cy=this.hudY+this.hudH/2,title=lv.mode==="daily"?"\u6BCF\u65E5\u4E00\u9898":"\u7B2C "+lv.n+" \u5173";text(ctx,title,108,cy,{size:40,align:"left",shadow:"rgba(0,0,0,0.3)"});let badge=lv.mode==="level"?lv.theme?lv.title:BADGE[lv.kind]:"";if(badge){let tx=108+textWidth(ctx,title,40)+14,bw=textWidth(ctx,badge,24)+28;fillRR(ctx,tx,cy-20,bw,40,20,lv.kind==="hard"?"#3A0D0B":"rgba(0,0,0,0.28)"),text(ctx,badge,tx+bw/2,cy+1,{size:24,color:lv.kind==="hard"?UI.danger:UI.gold})}let right=app2.menu?app2.menu.left-16:app2.W-24;text(ctx,"\u5269 "+g.remaining+" \u5F20",right,cy,{size:28,align:"right",color:UI.dim}),this._drawTargets(ctx),this.tip&&text(ctx,this.tip,app2.W/2,this.tipY,{size:28,color:UI.gold});let alpha=Math.min(1,this.intro*1.6),drop=(1-ease.outCubic(this.intro))*-46,sk=this.shuffleT>0?1-.32*Math.sin(Math.PI*this.shuffleT):1,glow=.55+.45*Math.sin(this.time*7);ctx.globalAlpha=alpha;for(let t of this.tiles){if(t.state!=="board"||this.returning.length&&this.returning.some(r2=>r2.id===t.id))continue;let r=this._rect(t),x=r.x,y=r.y+drop*(1+t.z*.35);this.shake&&this.shake.id===t.id&&(x+=Math.sin(this.shake.t*60)*5);let w=this.tw*sk,h=this.th*sk;x+=(this.tw-w)/2,y+=(this.th-h)/2,atlas.draw(ctx,t.comp,x,y,this.tw,this.th,w,h),g.isFree(t.id)?this.hintIds&&this.hintIds.includes(t.id)&&strokeRR(ctx,x-4,y-4,w+8,h+this.lift+8,w*.18,"rgba(255,225,77,"+glow.toFixed(3)+")",6):atlas.shade(ctx,x,y,w,h)}ctx.globalAlpha=1;let danger=g.bar.length>=BAR_SIZE-1&&g.phase==="playing";if(fillRR(ctx,24,this.barY,702,140,30,"rgba(40,6,4,0.4)"),danger){let a=.6+.4*Math.sin(this.time*9);strokeRR(ctx,24,this.barY,702,140,30,"rgba(255,225,77,"+a.toFixed(3)+")",7)}else strokeRR(ctx,24,this.barY,702,140,30,UI.panelEdge,4);let bd=tileDepth(BAR_H);for(let i=0;i<BAR_SIZE;i++)fillRR(ctx,this._slotX(i,BAR_SIZE),this.barTileY,BAR_W,BAR_H+bd,12,"rgba(255,255,255,0.08)");for(let v of this.vhold)atlas.draw(ctx,v.comp,v.x,v.y,BAR_W,BAR_H,HOLD_W,HOLD_H),this.hintIds&&this.hintIds.includes(v.id)&&strokeRR(ctx,v.x-4,v.y-4,HOLD_W+8,HOLD_H+12,12,"rgba(255,225,77,"+glow.toFixed(3)+")",5);for(let v of this.vbar){let{x,y,w,h}=v;if(v.form&&v.form.delay<=0){let t=v.form.t,k=1+.24*Math.sin(Math.PI*Math.min(1,t*1.3));x-=(w*k-w)/2,y-=(h*k-h)/2,w*=k,h*=k,ctx.globalAlpha=Math.max(0,1-t*t)}atlas.draw(ctx,v.comp,x,y,BAR_W,BAR_H,w,h),ctx.globalAlpha=1,this.hintIds&&this.hintIds.includes(v.id)&&!v.form&&strokeRR(ctx,x-4,y-4,w+8,h+bd+8,14,"rgba(255,225,77,"+glow.toFixed(3)+")",5)}for(let r of this.returning){let t=g.tiles[r.id],to=this._rect(t),k=ease.outCubic(r.t);atlas.draw(ctx,r.comp,r.x0+(to.x-r.x0)*k,r.y0+(to.y-r.y0)*k,this.tw,this.th,BAR_W+(this.tw-BAR_W)*k,BAR_H+(this.th-BAR_H)*k)}this.ui.draw(ctx,this.time);for(let s of this.sparks)ctx.globalAlpha=1-s.t,ctx.fillStyle=s.c,ctx.fillRect(s.x-5,s.y-5,10,10);ctx.globalAlpha=1;for(let f of this.floaters){let k=f.t<.18?ease.outBack(f.t/.18):1,a=f.t>.65?1-(f.t-.65)/.35:1,fy=f.y-f.t*60;ctx.globalAlpha=a,ctx.font="bold "+Math.round(150*k)+"px "+KAI,ctx.textAlign="center",ctx.textBaseline="middle",ctx.lineJoin="round",ctx.strokeStyle=UI.ink,ctx.lineWidth=16,ctx.strokeText(f.c,f.x,fy),ctx.fillStyle=UI.gold,ctx.fillText(f.c,f.x,fy),ctx.globalAlpha=1,text(ctx,f.sub,f.x,fy+92,{size:30,stroke:UI.ink,strokeWidth:8,alpha:a}),f.isNew&&text(ctx,"\u65B0\u5B57\u5165\u5E93",f.x,fy-100,{size:26,color:UI.ok,stroke:UI.ink,strokeWidth:7,alpha:a})}this.shuffleT>0&&(ctx.fillStyle="rgba(255,255,255,"+(.28*this.shuffleT).toFixed(3)+")",ctx.fillRect(0,0,app2.W,app2.H)),this.tutorial&&g.phase==="playing"&&this._drawFinger(ctx)}_drawTargets(ctx){let atlas=this.app.atlas,g=this.game,active=new Set(g.bar.map(id=>g.owner.get(g.tiles[id].comp)));for(let card of this.cards){let t=card.t,done=t.got>=t.need,p=this.pulse.get(t.c)||0,k=1+.18*Math.sin(Math.PI*p),w=card.w*k,x=card.x-(w-card.w)/2,y=card.y-(w-card.w)/2;active.has(t.c)&&!done&&fillRR(ctx,x-6,y-6,w+12,w+tileDepth(w)+12,18,"rgba(255,225,77,0.55)"),ctx.globalAlpha=done?.45:1,atlas.drawGlyph(ctx,t.c,done?TILE_COLORS.INK:TILE_COLORS.RED,x,y,w,w),ctx.globalAlpha=1;let label=done?"\u2713":t.got+"/"+t.need;text(ctx,label,card.x+card.w/2,card.y+card.h+26,{size:24,color:done?UI.ok:UI.dim})}}_drawFinger(ctx){let g=this.game,id=this.built.solution.find(s=>g.tiles[s].state==="board");if(id===void 0)return;let r=this._rect(g.tiles[id]),pulse=.5+.5*Math.sin(this.time*6);strokeRR(ctx,r.x-5,r.y-5,this.tw+10,this.th+this.lift+10,this.tw*.18,"rgba(255,215,106,"+(.5+.5*pulse).toFixed(3)+")",6),icons.hand(ctx,r.x+this.tw*.62,r.y+this.th*.95+pulse*12,96)}};var App=class{constructor(platform2){this.p=platform2,this.canvas=platform2.canvas,this.ctx=this.canvas.getContext("2d");let info=platform2.info;this.W=750,this.scale=this.canvas.width/750,this.H=this.canvas.height/this.scale,this.unit=750/info.width,this.safeTop=info.safeTop*this.unit,this.safeBottom=info.safeBottom*this.unit;let m=info.menu;this.menu=m?{left:m.left*this.unit,top:m.top*this.unit,right:m.right*this.unit,bottom:m.bottom*this.unit}:null,this.save=new SaveStore(platform2.storage),this.audio=new AudioService(platform2,this.save),this.ads=new AdService(this),this.atlas=new TileAtlas(platform2,this.scale),this.share=new ShareService(this),this.scene=null,this.modals=[],this.toasts=[],this.time=0,this.last=0,this.paused=!1,this.pointerDown=!1,this.idle=0,platform2.onTouch({start:(x,y)=>this._down(x*this.unit,y*this.unit),move:(x,y)=>this._move(x*this.unit,y*this.unit),end:(x,y)=>this._up(x*this.unit,y*this.unit)}),platform2.lifecycle.onHide(()=>{this.paused=!0,this.save.commit(),this.scene&&this.scene.onHide&&this.scene.onHide()}),platform2.lifecycle.onShow(()=>{this.paused=!1,this.last=0,this.idle=0,this.scene&&this.scene.onShow&&this.scene.onShow()})}start(){this.setScene(new LoadingScene(this));let loop=ts=>{this._frame(ts),this.p.raf(loop)};this.p.raf(loop)}setScene(scene){this.scene&&this.scene.exit&&this.scene.exit(),this.modals.length=0,this.scene=scene,this.idle=0,scene.enter&&scene.enter()}goHome(){this.setScene(new HomeScene(this))}startLevel(n){this.ads.startRound(),this.setScene(new PlayScene(this,levelConfig(n)))}startDaily(){this.ads.startRound(),this.setScene(new PlayScene(this,dailyConfig(this.today())))}today(){return dateKey(new Date)}pushModal(m){return this.modals.push(m),this.idle=0,m}popModal(m){let i=this.modals.indexOf(m);i>=0&&this.modals.splice(i,1),this.idle=0}toast(str2){this.toasts.push({str:str2,t:0}),this.toasts.length>3&&this.toasts.shift()}vibrate(kind){this.save.data.settings.vibrate&&this.p.vibrate(kind)}_top(){return this.modals.length?this.modals[this.modals.length-1]:this.scene}_down(x,y){this.pointerDown=!0,this.idle=0;let t=this._top();t&&t.down&&t.down(x,y)}_move(x,y){let t=this._top();t&&t.move&&t.move(x,y)}_up(x,y){this.pointerDown=!1,this.idle=0;let t=this._top();t&&t.up&&t.up(x,y)}_frame(ts){this.last||(this.last=ts);let dt=(ts-this.last)/1e3;if(this.last=ts,dt>.05&&(dt=.05),dt<0&&(dt=0),this.paused)return;this.time+=dt,this.scene&&this.scene.update(dt);for(let i=0;i<this.modals.length;i++)this.modals[i].update(dt);for(let i=this.toasts.length-1;i>=0;i--)this.toasts[i].t+=dt,this.toasts[i].t>2.6&&this.toasts.splice(i,1);let busy=this.pointerDown||this.modals.length>0||this.toasts.length>0||!this.scene||!this.scene.busy||this.scene.busy();if(this.idle=busy?0:this.idle+1,this.idle>12)return;let ctx=this.ctx;ctx.setTransform(this.scale,0,0,this.scale,0,0),this.drawBackground(ctx),this.scene&&this.scene.draw(ctx);for(let i=0;i<this.modals.length;i++)this.modals[i].draw(ctx);this._drawToasts(ctx)}drawBackground(ctx){ctx.fillStyle=vGrad(ctx,0,this.H,UI.bgTop,UI.bgBottom),ctx.fillRect(0,0,this.W,this.H);let g=ctx.createRadialGradient(this.W/2,this.H*.42,80,this.W/2,this.H*.42,this.H*.75);g.addColorStop(0,"rgba(255,190,120,0.18)"),g.addColorStop(1,"rgba(0,0,0,0.22)"),ctx.fillStyle=g,ctx.fillRect(0,0,this.W,this.H)}_drawToasts(ctx){let y=this.H*.4;for(let i=0;i<this.toasts.length;i++){let t=this.toasts[i],a=t.t<.2?t.t/.2:t.t>2.2?Math.max(0,1-(t.t-2.2)/.4):1,w=Math.min(this.W-60,textWidth(ctx,t.str,30)+70);ctx.globalAlpha=a,fillRR(ctx,(this.W-w)/2,y-36,w,72,36,"rgba(50,10,8,0.93)"),ctx.globalAlpha=1,text(ctx,t.str,this.W/2,y,{size:30,alpha:a}),y+=86}}};function createIosPlatform(){let stage=document.getElementById("stage"),canvas=document.getElementById("game"),box=stage.parentElement,vw=box&&box.clientWidth||window.innerWidth||390,height=box&&box.clientHeight||window.innerHeight||844,width=vw<560?vw:Math.min(vw,Math.round(height*.5)),dpr=Math.max(2,Math.min(window.devicePixelRatio||1,2));stage.style.width=width+"px",stage.style.height=height+"px",canvas.width=Math.round(width*dpr),canvas.height=Math.round(height*dpr);let sat=0,sab=0;try{let cs=getComputedStyle(document.documentElement);sat=parseFloat(cs.getPropertyValue("--sat"))||0,sab=parseFloat(cs.getPropertyValue("--sab"))||0}catch(e){}let safeTop=Math.max(16,sat),safeBottom=Math.max(12,sab),actx=null,unlocked=!1,bufCache=new Map,rawCache=new Map,musicHandles=new Set;function ensureAudioCtx(){if(!actx){let AC=window.AudioContext||window.webkitAudioContext;AC&&(actx=new AC,actx.onstatechange=()=>{unlocked&&actx&&(actx.state==="suspended"||actx.state==="interrupted")&&actx.resume().catch(()=>{})})}actx&&(actx.state==="suspended"||actx.state==="interrupted")&&actx.resume().catch(()=>{}),unlocked=!0,musicHandles.forEach(h=>h._onUnlock&&h._onUnlock())}["touchstart","pointerdown","touchend","mousedown","keydown"].forEach(ev=>{window.addEventListener(ev,ensureAudioCtx,{passive:!0})});let resumeOnVisible=()=>{typeof document!="undefined"&&document.hidden||(actx&&(actx.state==="suspended"||actx.state==="interrupted")&&actx.resume().catch(()=>{}),musicHandles.forEach(h=>h._onResume&&h._onResume()))};document.addEventListener("visibilitychange",resumeOnVisible),window.addEventListener("pageshow",resumeOnVisible);function loadBuffer(src){if(bufCache.has(src))return Promise.resolve(bufCache.get(src));if(!actx||typeof fetch!="function")return Promise.resolve(null);let rawPromise=rawCache.has(src)?rawCache.get(src):fetch(src).then(r=>r.ok?r.arrayBuffer():null).catch(()=>null);return rawCache.set(src,rawPromise),rawPromise.then(ab=>!ab||!actx?null:actx.decodeAudioData(ab.slice(0)).then(decoded=>(bufCache.set(src,decoded),decoded)).catch(()=>null))}let audio={create(src,o={}){let isLoop=!!o.loop,vol=o.volume===void 0?1:o.volume,wantLoop=!1,paused=!1,loopSrc=null,loopGain=null;typeof fetch=="function"&&!rawCache.has(src)&&rawCache.set(src,fetch(src).then(r=>r.ok?r.arrayBuffer():null).catch(()=>null));let fallback=new Audio(src);fallback.loop=isLoop,fallback.volume=vol,fallback.preload="auto";function startLoopBuffer(){!wantLoop||paused||!actx||actx.state!=="running"||loadBuffer(src).then(buf=>{if(!(!buf||!wantLoop||paused||!actx||loopSrc))try{let s=actx.createBufferSource();s.buffer=buf,s.loop=!0;let g=actx.createGain();g.gain.value=vol,s.connect(g),g.connect(actx.destination),s.start(0),loopSrc=s,loopGain=g,fallback.pause()}catch(e){}})}let handle={_onUnlock(){isLoop&&wantLoop&&!paused&&startLoopBuffer()},_onResume(){isLoop&&wantLoop&&!paused&&startLoopBuffer()},play(){if(paused=!1,isLoop){if(wantLoop=!0,actx&&actx.state==="running"){startLoopBuffer();return}try{let pr=fallback.play();pr&&pr.catch&&pr.catch(()=>{})}catch(e){}return}if(actx&&actx.state==="running"){loadBuffer(src).then(buf=>{if(!(!buf||!actx))try{let s=actx.createBufferSource();s.buffer=buf;let g=actx.createGain();g.gain.value=vol,s.connect(g),g.connect(actx.destination),s.start(0)}catch(e){}});return}try{fallback.currentTime=0;let pr=fallback.play();pr&&pr.catch&&pr.catch(()=>{})}catch(e){}},pause(){if(paused=!0,loopSrc){try{loopSrc.stop()}catch(e){}loopSrc=null,loopGain=null}fallback.pause()},stop(){if(wantLoop=!1,paused=!0,loopSrc){try{loopSrc.stop()}catch(e){}loopSrc=null,loopGain=null}fallback.pause();try{fallback.currentTime=0}catch(e){}},setVolume(v){if(vol=v,loopGain&&actx)try{loopGain.gain.setValueAtTime(v,actx.currentTime)}catch(e){}fallback.volume=v}};return isLoop&&musicHandles.add(handle),handle}};function onTouch(h){let active=null,pos=e=>{let r=canvas.getBoundingClientRect();return[(e.clientX-r.left)*width/r.width,(e.clientY-r.top)*height/r.height]};canvas.addEventListener("pointerdown",e=>{if(ensureAudioCtx(),active!==null)return;active=e.pointerId;try{canvas.setPointerCapture(e.pointerId)}catch(err){}let p=pos(e);h.start(p[0],p[1]),e.preventDefault()}),canvas.addEventListener("pointermove",e=>{if(e.pointerId!==active)return;let p=pos(e);h.move(p[0],p[1])});let end=e=>{if(e.pointerId!==active)return;active=null;let p=pos(e);h.end(p[0],p[1])};canvas.addEventListener("pointerup",end),canvas.addEventListener("pointercancel",end)}let storage={get(key){try{return localStorage.getItem(key)}catch(e){return null}},set(key,value){try{localStorage.setItem(key,value)}catch(e){}}},ads={hasRewarded:!1,preload(){},showRewarded(){return Promise.resolve("unavailable")},showInterstitial(){return Promise.resolve(!1)},showBanner(){},hideBanner(){}},getDefaultShare=()=>({title:"",imageUrl:"",query:""}),share={setDefault(fn){getDefaultShare=fn},share(p){let text2=p&&p.title||getDefaultShare().title||"";return navigator.share?navigator.share({title:text2,text:text2}).catch(()=>null):(navigator.clipboard&&navigator.clipboard.writeText&&navigator.clipboard.writeText(text2).catch(()=>{}),Promise.resolve(null))},canvasToImage(cv){try{return cv.toDataURL("image/png")}catch(e){return""}}},showCbs=[],hideCbs=[];return document.addEventListener("visibilitychange",()=>{(document.hidden?hideCbs:showCbs).forEach(f=>f({}))}),{name:"ios",flavor:"ios",canvas,info:{width,height,dpr,safeTop,safeBottom,menu:null},createCanvas(w,h){let c=document.createElement("canvas");return c.width=w,c.height=h,c},raf:cb=>requestAnimationFrame(cb),now:()=>Date.now(),onTouch,storage,vibrate(){try{navigator.vibrate&&navigator.vibrate(8)}catch(e){}},audio,ads,share,lifecycle:{launchQuery:{},lastShow:()=>({}),onShow:cb=>showCbs.push(cb),onHide:cb=>hideCbs.push(cb)},recorder:null,sidebar:null}}var platform;platform=createIosPlatform();var app=new App(platform);app.start();window.__app=app;})();
