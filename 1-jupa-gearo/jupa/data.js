window.PHOTOS={"giay-a4": "https://images.unsplash.com/photo-1470790376778-a9fbc86d70e2?w=800&h=800&fit=crop&q=75&auto=format", "but-bi": "https://images.unsplash.com/photo-1672611492365-286b9bb1c2db?w=800&h=800&fit=crop&q=75&auto=format", "but-gel": "https://images.unsplash.com/photo-1601311911926-dbdae16e54c9?w=800&h=800&fit=crop&q=75&auto=format", "highlight": "https://images.unsplash.com/photo-1580569214296-5cf2bffc5ccd?w=800&h=800&fit=crop&q=75&auto=format", "so-lo-xo": "https://images.pexels.com/photos/16472571/pexels-photo-16472571.jpeg?auto=compress&cs=tinysrgb&w=800&h=800&fit=crop", "so-bia-da": "https://images.unsplash.com/photo-1672338099451-f9f7c11a02a4?w=800&h=800&fit=crop&q=75&auto=format", "bia-cong": "https://images.pexels.com/photos/34293528/pexels-photo-34293528.jpeg?auto=compress&cs=tinysrgb&w=800&h=800&fit=crop", "kep-giay": "https://images.pexels.com/photos/7054378/pexels-photo-7054378.jpeg?auto=compress&cs=tinysrgb&w=800&h=800&fit=crop", "bam-kim": "https://images.unsplash.com/photo-1562966700-49bb28f1c62d?w=800&h=800&fit=crop&q=75&auto=format", "keo": "https://images.pexels.com/photos/5412228/pexels-photo-5412228.jpeg?auto=compress&cs=tinysrgb&w=800&h=800&fit=crop", "bang-keo": "https://images.pexels.com/photos/4498136/pexels-photo-4498136.jpeg?auto=compress&cs=tinysrgb&w=800&h=800&fit=crop", "may-tinh": "https://images.pexels.com/photos/5921494/pexels-photo-5921494.jpeg?auto=compress&cs=tinysrgb&w=800&h=800&fit=crop", "thuoc": "https://images.pexels.com/photos/19585984/pexels-photo-19585984.jpeg?auto=compress&cs=tinysrgb&w=800&h=800&fit=crop", "but-mau": "https://images.pexels.com/photos/4480173/pexels-photo-4480173.jpeg?auto=compress&cs=tinysrgb&w=800&h=800&fit=crop", "desk": "https://images.pexels.com/photos/7658310/pexels-photo-7658310.jpeg?auto=compress&cs=tinysrgb&w=800&h=800&fit=crop", "school": "https://images.pexels.com/photos/5445610/pexels-photo-5445610.jpeg?auto=compress&cs=tinysrgb&w=800&h=800&fit=crop"};
/* DỮ LIỆU MẪU : tên hàng, giá, mã đều tự đặt */
window.CATS={giay:'Giấy in',but:'Bút viết',so:'Sổ & tập',file:'File hồ sơ',dungcu:'Dụng cụ văn phòng',hocsinh:'Đồ học sinh'};
window.OLD={'but-bi':78,'but-gel':105,'so-lo-xo':28,'bia-cong':48,'keo':24,'bang-keo':18,'but-mau':40};
window.PRODUCTS=[
['giay-a4','Giấy in A4 70gsm (ream 500 tờ)','giay','ream',68000,[[10,65000],[50,61000]],'Bán chạy'],
['but-bi','Bút bi 0.5mm (hộp 20 cây)','but','hộp',62000,[[10,57000],[50,52000]],'Bán chạy'],
['but-gel','Bút gel mực nhanh khô (hộp 12 cây)','but','hộp',84000,[[10,78000],[40,72000]],''],
['highlight','Bút dạ quang (bộ nhiều màu)','but','bộ',27000,[[20,24000],[100,21000]],'Mới'],
['so-lo-xo','Sổ lò xo A5 120 trang','so','quyển',22000,[[20,19000],[100,16500]],'Bán chạy'],
['so-bia-da','Sổ bìa da B5 cao cấp','so','quyển',95000,[[10,86000],[50,78000]],''],
['bia-cong','Bìa còng A4 gáy 7cm','file','cái',38000,[[20,34000],[100,30000]],''],
['kep-giay','Kẹp giấy nhiều màu (hộp 100)','dungcu','hộp',9000,[[30,7500],[100,6500]],''],
['bam-kim','Bấm kim số 10','dungcu','cái',29000,[[20,25000],[100,22000]],''],
['keo','Kéo văn phòng 18cm','dungcu','cái',18000,[[24,15500],[100,13500]],''],
['bang-keo','Băng keo trong 48mm (cuộn lớn)','dungcu','cuộn',14000,[[36,12000],[144,10500]],''],
['may-tinh','Máy tính để bàn 12 số','dungcu','cái',145000,[[5,135000],[20,125000]],'Mới'],
['thuoc','Thước nhựa dẻo 30cm','hocsinh','cái',6000,[[50,4800],[200,4000]],''],
['but-mau','Bút sáp màu (hộp nhiều màu)','hocsinh','hộp',32000,[[20,28000],[100,24000]],'Mới']
].map(a=>({id:a[0],name:a[1],cat:a[2],unit:a[3],price:a[4],tiers:a[5],badge:a[6],old:(OLD[a[0]]||0)*1000,img:PHOTOS[a[0]]}));
