a = prompt("Input lenght of the brick");
lenb = parseInt(a);
b = prompt("Input width of the brick");
widb = parseInt(b);
c = prompt("Input hight of the brick");
higb = parseInt(c);
d = prompt("Input lenght of the hole");
lenh = parseInt(d);
e = prompt("Input width of the hole");
widh = parseInt(e);
if ((lenb <= lenh && widb <= widh) || (lenb <= widh && widb <= lenh) || 
(lenb <= lenh && higb <= widh) || (lenb <= widh && higb <= lenh) || 
(widb <= lenh && higb <= widh) || (widb <= widh && higb <= lenh)) {
    document.write("The brick will fit in the hole.");
} else document.write("The brick won't fit in the hole.");