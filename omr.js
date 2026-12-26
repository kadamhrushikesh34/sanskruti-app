/* Sanskruti Classes - OMR reader (no AI, no server cost). Reads the bubble sheets printed by Sankalp Education Foundation. */
(function () {
  'use strict';
  const TPL = {"G":{"W":620.25,"H":876.75,"dx":21.0,"r":5.7,"marksL":[21.0,[40.5,55.5,70.5,85.5,100.5,115.5,130.5,145.5,160.5,175.5,190.5,205.5,220.5,235.5,250.5,265.5,280.5,295.5,310.5,325.5,340.5,355.5,370.5,385.5,400.5,415.5,430.5,445.5,460.5,475.5,490.5,505.5,520.5,535.5,550.5,565.5,580.5,595.5,610.5,625.5,640.5,655.5,670.5,685.5,700.5,715.5,730.5,745.5,760.5,775.5,790.5,805.5,820.5,835.5]],"marksR":[599.2,[25.5,40.5,55.5,70.5,85.5,100.5,115.5,130.5,145.5,160.5,175.5,190.5,205.5,220.5,235.5,250.5,265.5,280.5,295.5,310.5,325.5,340.5,355.5,370.5,385.5,400.5,415.5,430.5,445.5,460.5,475.5,490.5,505.5,520.5,535.5,550.5,565.5,580.5,595.5,610.5,625.5,640.5,655.5,670.5,685.5,700.5,715.5,730.5,745.5,760.5,775.5,790.5,805.5,820.5,835.5,850.5]],"rollx":[75.0,90.0,105.0,120.0],"rolly":[145.5,160.5,175.5,190.5,205.5,220.5,235.5,250.5,265.5,280.5]},"S":{"50":{"name":"50 MCQ","pages":[[[1,104.2,325.5],[2,104.2,340.5],[3,104.2,355.5],[4,104.2,370.5],[5,104.2,385.5],[6,104.2,415.5],[7,104.2,430.5],[8,104.2,445.5],[9,104.2,460.5],[10,104.2,475.5],[11,104.2,505.5],[12,104.2,520.5],[13,104.2,535.5],[14,104.2,550.5],[15,104.2,565.5],[16,104.2,595.5],[17,104.2,610.5],[18,104.2,625.5],[19,104.2,640.5],[20,104.2,655.5],[21,104.2,685.5],[22,104.2,700.5],[23,104.2,715.5],[24,104.2,730.5],[25,104.2,745.5],[26,297.0,325.5],[27,297.0,340.5],[28,297.0,355.5],[29,297.0,370.5],[30,297.0,385.5],[31,297.0,415.5],[32,297.0,430.5],[33,297.0,445.5],[34,297.0,460.5],[35,297.0,475.5],[36,297.0,505.5],[37,297.0,520.5],[38,297.0,535.5],[39,297.0,550.5],[40,297.0,565.5],[41,297.0,595.5],[42,297.0,610.5],[43,297.0,625.5],[44,297.0,640.5],[45,297.0,655.5],[46,297.0,685.5],[47,297.0,700.5],[48,297.0,715.5],[49,297.0,730.5],[50,297.0,745.5]]],"sections":[["All questions",1,50]]},"75":{"name":"75 MCQ (Physics, Chemistry, Maths)","pages":[[[1,104.2,325.5],[2,104.2,340.5],[3,104.2,355.5],[4,104.2,370.5],[5,104.2,385.5],[6,104.2,415.5],[7,104.2,430.5],[8,104.2,445.5],[9,104.2,460.5],[10,104.2,475.5],[11,104.2,505.5],[12,104.2,520.5],[13,104.2,535.5],[14,104.2,550.5],[15,104.2,565.5],[16,104.2,595.5],[17,104.2,610.5],[18,104.2,625.5],[19,104.2,640.5],[20,104.2,655.5],[21,104.2,685.5],[22,104.2,700.5],[23,104.2,715.5],[24,104.2,730.5],[25,104.2,745.5],[26,297.0,325.5],[27,297.0,340.5],[28,297.0,355.5],[29,297.0,370.5],[30,297.0,385.5],[31,297.0,415.5],[32,297.0,430.5],[33,297.0,445.5],[34,297.0,460.5],[35,297.0,475.5],[36,297.0,505.5],[37,297.0,520.5],[38,297.0,535.5],[39,297.0,550.5],[40,297.0,565.5],[41,297.0,595.5],[42,297.0,610.5],[43,297.0,625.5],[44,297.0,640.5],[45,297.0,655.5],[46,297.0,685.5],[47,297.0,700.5],[48,297.0,715.5],[49,297.0,730.5],[50,297.0,745.5],[51,483.8,325.5],[52,483.8,340.5],[53,483.8,355.5],[54,483.8,370.5],[55,483.8,385.5],[56,483.8,415.5],[57,483.8,430.5],[58,483.8,445.5],[59,483.8,460.5],[60,483.8,475.5],[61,483.8,505.5],[62,483.8,520.5],[63,483.8,535.5],[64,483.8,550.5],[65,483.8,565.5],[66,483.8,595.5],[67,483.8,610.5],[68,483.8,625.5],[69,483.8,640.5],[70,483.8,655.5],[71,483.8,685.5],[72,483.8,700.5],[73,483.8,715.5],[74,483.8,730.5],[75,483.8,745.5]]],"sections":[["Physics",1,25],["Chemistry",26,50],["Maths",51,75]]},"150":{"name":"150 MCQ (MHT-CET PCM)","pages":[[[1,83.2,370.5],[2,83.2,385.5],[3,83.2,400.5],[4,83.2,415.5],[5,83.2,430.5],[6,83.2,460.5],[7,83.2,475.5],[8,83.2,490.5],[9,83.2,505.5],[10,83.2,520.5],[11,83.2,550.5],[12,83.2,565.5],[13,83.2,580.5],[14,83.2,595.5],[15,83.2,610.5],[16,83.2,640.5],[17,83.2,655.5],[18,83.2,670.5],[19,83.2,685.5],[20,83.2,700.5],[21,83.2,730.5],[22,83.2,745.5],[23,83.2,760.5],[24,83.2,775.5],[25,83.2,790.5],[26,213.0,370.5],[27,213.0,385.5],[28,213.0,400.5],[29,213.0,415.5],[30,213.0,430.5],[31,213.0,460.5],[32,213.0,475.5],[33,213.0,490.5],[34,213.0,505.5],[35,213.0,520.5],[36,213.0,550.5],[37,213.0,565.5],[38,213.0,580.5],[39,213.0,595.5],[40,213.0,610.5],[41,213.0,640.5],[42,213.0,655.5],[43,213.0,670.5],[44,213.0,685.5],[45,213.0,700.5],[46,213.0,730.5],[47,213.0,745.5],[48,213.0,760.5],[49,213.0,775.5],[50,213.0,790.5],[51,327.0,370.5],[52,327.0,385.5],[53,327.0,400.5],[54,327.0,415.5],[55,327.0,430.5],[56,327.0,460.5],[57,327.0,475.5],[58,327.0,490.5],[59,327.0,505.5],[60,327.0,520.5],[61,327.0,550.5],[62,327.0,565.5],[63,327.0,580.5],[64,327.0,595.5],[65,327.0,610.5],[66,327.0,640.5],[67,327.0,655.5],[68,327.0,670.5],[69,327.0,685.5],[70,327.0,700.5],[71,327.0,730.5],[72,327.0,745.5],[73,327.0,760.5],[74,327.0,775.5],[75,327.0,790.5],[76,456.8,370.5],[77,456.8,385.5],[78,456.8,400.5],[79,456.8,415.5],[80,456.8,430.5],[81,456.8,460.5],[82,456.8,475.5],[83,456.8,490.5],[84,456.8,505.5],[85,456.8,520.5],[86,456.8,550.5],[87,456.8,565.5],[88,456.8,580.5],[89,456.8,595.5],[90,456.8,610.5],[91,456.8,640.5],[92,456.8,655.5],[93,456.8,670.5],[94,456.8,685.5],[95,456.8,700.5],[96,456.8,730.5],[97,456.8,745.5],[98,456.8,760.5],[99,456.8,775.5],[100,456.8,790.5]],[[101,111.0,130.5],[102,111.0,145.5],[103,111.0,160.5],[104,111.0,175.5],[105,111.0,190.5],[106,111.0,220.5],[107,111.0,235.5],[108,111.0,250.5],[109,111.0,265.5],[110,111.0,280.5],[111,111.0,310.5],[112,111.0,325.5],[113,111.0,340.5],[114,111.0,355.5],[115,111.0,370.5],[116,111.0,400.5],[117,111.0,415.5],[118,111.0,430.5],[119,111.0,445.5],[120,111.0,460.5],[121,111.0,490.5],[122,111.0,505.5],[123,111.0,520.5],[124,111.0,535.5],[125,111.0,550.5],[126,240.8,130.5],[127,240.8,145.5],[128,240.8,160.5],[129,240.8,175.5],[130,240.8,190.5],[131,240.8,220.5],[132,240.8,235.5],[133,240.8,250.5],[134,240.8,265.5],[135,240.8,280.5],[136,240.8,310.5],[137,240.8,325.5],[138,240.8,340.5],[139,240.8,355.5],[140,240.8,370.5],[141,240.8,400.5],[142,240.8,415.5],[143,240.8,430.5],[144,240.8,445.5],[145,240.8,460.5],[146,240.8,490.5],[147,240.8,505.5],[148,240.8,520.5],[149,240.8,535.5],[150,240.8,550.5]]],"sections":[["Physics",1,50],["Chemistry",51,100],["Maths",101,150]]},"180":{"name":"180 MCQ (NEET)","pages":[[[1,91.5,370.5],[2,91.5,385.5],[3,91.5,400.5],[4,91.5,415.5],[5,91.5,430.5],[6,91.5,460.5],[7,91.5,475.5],[8,91.5,490.5],[9,91.5,505.5],[10,91.5,520.5],[11,91.5,550.5],[12,91.5,565.5],[13,91.5,580.5],[14,91.5,595.5],[15,91.5,610.5],[16,91.5,640.5],[17,91.5,655.5],[18,91.5,670.5],[19,91.5,685.5],[20,91.5,700.5],[21,91.5,730.5],[22,91.5,745.5],[23,91.5,760.5],[24,91.5,775.5],[25,91.5,790.5],[26,211.5,370.5],[27,211.5,385.5],[28,211.5,400.5],[29,211.5,415.5],[30,211.5,430.5],[31,211.5,460.5],[32,211.5,475.5],[33,211.5,490.5],[34,211.5,505.5],[35,211.5,520.5],[36,211.5,550.5],[37,211.5,565.5],[38,211.5,580.5],[39,211.5,595.5],[40,211.5,610.5],[41,211.5,640.5],[42,211.5,655.5],[43,211.5,670.5],[44,211.5,685.5],[45,211.5,700.5],[46,363.8,370.5],[47,363.8,385.5],[48,363.8,400.5],[49,363.8,415.5],[50,363.8,430.5],[51,363.8,460.5],[52,363.8,475.5],[53,363.8,490.5],[54,363.8,505.5],[55,363.8,520.5],[56,363.8,550.5],[57,363.8,565.5],[58,363.8,580.5],[59,363.8,595.5],[60,363.8,610.5],[61,363.8,640.5],[62,363.8,655.5],[63,363.8,670.5],[64,363.8,685.5],[65,363.8,700.5],[66,363.8,730.5],[67,363.8,745.5],[68,363.8,760.5],[69,363.8,775.5],[70,363.8,790.5],[71,483.8,370.5],[72,483.8,385.5],[73,483.8,400.5],[74,483.8,415.5],[75,483.8,430.5],[76,483.8,460.5],[77,483.8,475.5],[78,483.8,490.5],[79,483.8,505.5],[80,483.8,520.5],[81,483.8,550.5],[82,483.8,565.5],[83,483.8,580.5],[84,483.8,595.5],[85,483.8,610.5],[86,483.8,640.5],[87,483.8,655.5],[88,483.8,670.5],[89,483.8,685.5],[90,483.8,700.5]],[[91,117.0,115.5],[92,117.0,130.5],[93,117.0,145.5],[94,117.0,160.5],[95,117.0,175.5],[96,117.0,205.5],[97,117.0,220.5],[98,117.0,235.5],[99,117.0,250.5],[100,117.0,265.5],[101,117.0,295.5],[102,117.0,310.5],[103,117.0,325.5],[104,117.0,340.5],[105,117.0,355.5],[106,117.0,385.5],[107,117.0,400.5],[108,117.0,415.5],[109,117.0,430.5],[110,117.0,445.5],[111,117.0,475.5],[112,117.0,490.5],[113,117.0,505.5],[114,117.0,520.5],[115,117.0,535.5],[116,237.0,115.5],[117,237.0,130.5],[118,237.0,145.5],[119,237.0,160.5],[120,237.0,175.5],[121,237.0,205.5],[122,237.0,220.5],[123,237.0,235.5],[124,237.0,250.5],[125,237.0,265.5],[126,237.0,295.5],[127,237.0,310.5],[128,237.0,325.5],[129,237.0,340.5],[130,237.0,355.5],[131,237.0,385.5],[132,237.0,400.5],[133,237.0,415.5],[134,237.0,430.5],[135,237.0,445.5],[136,237.0,475.5],[137,237.0,490.5],[138,237.0,505.5],[139,237.0,520.5],[140,237.0,535.5],[141,357.0,115.5],[142,357.0,130.5],[143,357.0,145.5],[144,357.0,160.5],[145,357.0,175.5],[146,357.0,205.5],[147,357.0,220.5],[148,357.0,235.5],[149,357.0,250.5],[150,357.0,265.5],[151,357.0,295.5],[152,357.0,310.5],[153,357.0,325.5],[154,357.0,340.5],[155,357.0,355.5],[156,357.0,385.5],[157,357.0,400.5],[158,357.0,415.5],[159,357.0,430.5],[160,357.0,445.5],[161,357.0,475.5],[162,357.0,490.5],[163,357.0,505.5],[164,357.0,520.5],[165,357.0,535.5],[166,477.0,115.5],[167,477.0,130.5],[168,477.0,145.5],[169,477.0,160.5],[170,477.0,175.5],[171,477.0,205.5],[172,477.0,220.5],[173,477.0,235.5],[174,477.0,250.5],[175,477.0,265.5],[176,477.0,295.5],[177,477.0,310.5],[178,477.0,325.5],[179,477.0,340.5],[180,477.0,355.5]]],"sections":[["Physics",1,45],["Chemistry",46,90],["Biology",91,180]]},"200":{"name":"200 MCQ (MHT-CET PCB)","pages":[[[1,111.0,355.5],[2,111.0,370.5],[3,111.0,385.5],[4,111.0,400.5],[5,111.0,415.5],[6,111.0,445.5],[7,111.0,460.5],[8,111.0,475.5],[9,111.0,490.5],[10,111.0,505.5],[11,111.0,535.5],[12,111.0,550.5],[13,111.0,565.5],[14,111.0,580.5],[15,111.0,595.5],[16,111.0,625.5],[17,111.0,640.5],[18,111.0,655.5],[19,111.0,670.5],[20,111.0,685.5],[21,111.0,715.5],[22,111.0,730.5],[23,111.0,745.5],[24,111.0,760.5],[25,111.0,775.5],[26,233.2,355.5],[27,233.2,370.5],[28,233.2,385.5],[29,233.2,400.5],[30,233.2,415.5],[31,233.2,445.5],[32,233.2,460.5],[33,233.2,475.5],[34,233.2,490.5],[35,233.2,505.5],[36,233.2,535.5],[37,233.2,550.5],[38,233.2,565.5],[39,233.2,580.5],[40,233.2,595.5],[41,233.2,625.5],[42,233.2,640.5],[43,233.2,655.5],[44,233.2,670.5],[45,233.2,685.5],[46,233.2,715.5],[47,233.2,730.5],[48,233.2,745.5],[49,233.2,760.5],[50,233.2,775.5],[51,355.5,355.5],[52,355.5,370.5],[53,355.5,385.5],[54,355.5,400.5],[55,355.5,415.5],[56,355.5,445.5],[57,355.5,460.5],[58,355.5,475.5],[59,355.5,490.5],[60,355.5,505.5],[61,355.5,535.5],[62,355.5,550.5],[63,355.5,565.5],[64,355.5,580.5],[65,355.5,595.5],[66,355.5,625.5],[67,355.5,640.5],[68,355.5,655.5],[69,355.5,670.5],[70,355.5,685.5],[71,355.5,715.5],[72,355.5,730.5],[73,355.5,745.5],[74,355.5,760.5],[75,355.5,775.5],[76,477.8,355.5],[77,477.8,370.5],[78,477.8,385.5],[79,477.8,400.5],[80,477.8,415.5],[81,477.8,445.5],[82,477.8,460.5],[83,477.8,475.5],[84,477.8,490.5],[85,477.8,505.5],[86,477.8,535.5],[87,477.8,550.5],[88,477.8,565.5],[89,477.8,580.5],[90,477.8,595.5],[91,477.8,625.5],[92,477.8,640.5],[93,477.8,655.5],[94,477.8,670.5],[95,477.8,685.5],[96,477.8,715.5],[97,477.8,730.5],[98,477.8,745.5],[99,477.8,760.5],[100,477.8,775.5]],[[101,111.8,100.5],[102,111.8,115.5],[103,111.8,130.5],[104,111.8,145.5],[105,111.8,160.5],[106,111.8,190.5],[107,111.8,205.5],[108,111.8,220.5],[109,111.8,235.5],[110,111.8,250.5],[111,111.8,280.5],[112,111.8,295.5],[113,111.8,310.5],[114,111.8,325.5],[115,111.8,340.5],[116,111.8,370.5],[117,111.8,385.5],[118,111.8,400.5],[119,111.8,415.5],[120,111.8,430.5],[121,111.8,460.5],[122,111.8,475.5],[123,111.8,490.5],[124,111.8,505.5],[125,111.8,520.5],[126,234.0,100.5],[127,234.0,115.5],[128,234.0,130.5],[129,234.0,145.5],[130,234.0,160.5],[131,234.0,190.5],[132,234.0,205.5],[133,234.0,220.5],[134,234.0,235.5],[135,234.0,250.5],[136,234.0,280.5],[137,234.0,295.5],[138,234.0,310.5],[139,234.0,325.5],[140,234.0,340.5],[141,234.0,370.5],[142,234.0,385.5],[143,234.0,400.5],[144,234.0,415.5],[145,234.0,430.5],[146,234.0,460.5],[147,234.0,475.5],[148,234.0,490.5],[149,234.0,505.5],[150,234.0,520.5],[151,356.2,100.5],[152,356.2,115.5],[153,356.2,130.5],[154,356.2,145.5],[155,356.2,160.5],[156,356.2,190.5],[157,356.2,205.5],[158,356.2,220.5],[159,356.2,235.5],[160,356.2,250.5],[161,356.2,280.5],[162,356.2,295.5],[163,356.2,310.5],[164,356.2,325.5],[165,356.2,340.5],[166,356.2,370.5],[167,356.2,385.5],[168,356.2,400.5],[169,356.2,415.5],[170,356.2,430.5],[171,356.2,460.5],[172,356.2,475.5],[173,356.2,490.5],[174,356.2,505.5],[175,356.2,520.5],[176,478.5,100.5],[177,478.5,115.5],[178,478.5,130.5],[179,478.5,145.5],[180,478.5,160.5],[181,478.5,190.5],[182,478.5,205.5],[183,478.5,220.5],[184,478.5,235.5],[185,478.5,250.5],[186,478.5,280.5],[187,478.5,295.5],[188,478.5,310.5],[189,478.5,325.5],[190,478.5,340.5],[191,478.5,370.5],[192,478.5,385.5],[193,478.5,400.5],[194,478.5,415.5],[195,478.5,430.5],[196,478.5,460.5],[197,478.5,475.5],[198,478.5,490.5],[199,478.5,505.5],[200,478.5,520.5]]],"sections":[["Physics",1,50],["Chemistry",51,100],["Biology",101,200]]},"200b":{"name":"200 MCQ (MHT-CET 21 Aug)","pages":[[[1,103.5,370.5],[2,103.5,385.5],[3,103.5,400.5],[4,103.5,415.5],[5,103.5,430.5],[6,103.5,460.5],[7,103.5,475.5],[8,103.5,490.5],[9,103.5,505.5],[10,103.5,520.5],[11,103.5,550.5],[12,103.5,565.5],[13,103.5,580.5],[14,103.5,595.5],[15,103.5,610.5],[16,103.5,640.5],[17,103.5,655.5],[18,103.5,670.5],[19,103.5,685.5],[20,103.5,700.5],[21,103.5,730.5],[22,103.5,745.5],[23,103.5,760.5],[24,103.5,775.5],[25,103.5,790.5],[26,233.2,370.5],[27,233.2,385.5],[28,233.2,400.5],[29,233.2,415.5],[30,233.2,430.5],[31,233.2,460.5],[32,233.2,475.5],[33,233.2,490.5],[34,233.2,505.5],[35,233.2,520.5],[36,233.2,550.5],[37,233.2,565.5],[38,233.2,580.5],[39,233.2,595.5],[40,233.2,610.5],[41,233.2,640.5],[42,233.2,655.5],[43,233.2,670.5],[44,233.2,685.5],[45,233.2,700.5],[46,233.2,730.5],[47,233.2,745.5],[48,233.2,760.5],[49,233.2,775.5],[50,233.2,790.5],[51,363.0,370.5],[52,363.0,385.5],[53,363.0,400.5],[54,363.0,415.5],[55,363.0,430.5],[56,363.0,460.5],[57,363.0,475.5],[58,363.0,490.5],[59,363.0,505.5],[60,363.0,520.5],[61,363.0,550.5],[62,363.0,565.5],[63,363.0,580.5],[64,363.0,595.5],[65,363.0,610.5],[66,363.0,640.5],[67,363.0,655.5],[68,363.0,670.5],[69,363.0,685.5],[70,363.0,700.5],[71,363.0,730.5],[72,363.0,745.5],[73,363.0,760.5],[74,363.0,775.5],[75,363.0,790.5],[76,492.8,370.5],[77,492.8,385.5],[78,492.8,400.5],[79,492.8,415.5],[80,492.8,430.5],[81,492.8,460.5],[82,492.8,475.5],[83,492.8,490.5],[84,492.8,505.5],[85,492.8,520.5],[86,492.8,550.5],[87,492.8,565.5],[88,492.8,580.5],[89,492.8,595.5],[90,492.8,610.5],[91,492.8,640.5],[92,492.8,655.5],[93,492.8,670.5],[94,492.8,685.5],[95,492.8,700.5],[96,492.8,730.5],[97,492.8,745.5],[98,492.8,760.5],[99,492.8,775.5],[100,492.8,790.5]],[[101,91.5,115.5],[102,91.5,130.5],[103,91.5,145.5],[104,91.5,160.5],[105,91.5,175.5],[106,91.5,205.5],[107,91.5,220.5],[108,91.5,235.5],[109,91.5,250.5],[110,91.5,265.5],[111,91.5,295.5],[112,91.5,310.5],[113,91.5,325.5],[114,91.5,340.5],[115,91.5,355.5],[116,91.5,385.5],[117,91.5,400.5],[118,91.5,415.5],[119,91.5,430.5],[120,91.5,445.5],[121,91.5,475.5],[122,91.5,490.5],[123,91.5,505.5],[124,91.5,520.5],[125,91.5,535.5],[126,221.2,115.5],[127,221.2,130.5],[128,221.2,145.5],[129,221.2,160.5],[130,221.2,175.5],[131,221.2,205.5],[132,221.2,220.5],[133,221.2,235.5],[134,221.2,250.5],[135,221.2,265.5],[136,221.2,295.5],[137,221.2,310.5],[138,221.2,325.5],[139,221.2,340.5],[140,221.2,355.5],[141,221.2,385.5],[142,221.2,400.5],[143,221.2,415.5],[144,221.2,430.5],[145,221.2,445.5],[146,221.2,475.5],[147,221.2,490.5],[148,221.2,505.5],[149,221.2,520.5],[150,221.2,535.5],[151,351.0,115.5],[152,351.0,130.5],[153,351.0,145.5],[154,351.0,160.5],[155,351.0,175.5],[156,351.0,205.5],[157,351.0,220.5],[158,351.0,235.5],[159,351.0,250.5],[160,351.0,265.5],[161,351.0,295.5],[162,351.0,310.5],[163,351.0,325.5],[164,351.0,340.5],[165,351.0,355.5],[166,351.0,385.5],[167,351.0,400.5],[168,351.0,415.5],[169,351.0,430.5],[170,351.0,445.5],[171,351.0,475.5],[172,351.0,490.5],[173,351.0,505.5],[174,351.0,520.5],[175,351.0,535.5],[176,480.8,115.5],[177,480.8,130.5],[178,480.8,145.5],[179,480.8,160.5],[180,480.8,175.5],[181,480.8,205.5],[182,480.8,220.5],[183,480.8,235.5],[184,480.8,250.5],[185,480.8,265.5],[186,480.8,295.5],[187,480.8,310.5],[188,480.8,325.5],[189,480.8,340.5],[190,480.8,355.5],[191,480.8,385.5],[192,480.8,400.5],[193,480.8,415.5],[194,480.8,430.5],[195,480.8,445.5],[196,480.8,475.5],[197,480.8,490.5],[198,480.8,505.5],[199,480.8,520.5],[200,480.8,535.5]]],"sections":[["Physics",1,50],["Chemistry",51,100],["Biology",101,200]]}}};
  const G = TPL.G, SHEETS = TPL.S;
  const R = G.r, DX = G.dx;
  const ML = G.marksL, MR = G.marksR; // [x, [y...]] timing marks of the left and the right edge, in PDF points

  // ---------- small maths helpers ----------
  function solve(A, b) { // Gauss elimination with partial pivoting, A is n x n
    const n = b.length;
    for (let i = 0; i < n; i++) {
      let p = i; for (let r = i + 1; r < n; r++) if (Math.abs(A[r][i]) > Math.abs(A[p][i])) p = r;
      if (Math.abs(A[p][i]) < 1e-12) return null;
      [A[i], A[p]] = [A[p], A[i]]; [b[i], b[p]] = [b[p], b[i]];
      for (let r = i + 1; r < n; r++) { const f = A[r][i] / A[i][i]; if (!f) continue; for (let c = i; c < n; c++) A[r][c] -= f * A[i][c]; b[r] -= f * b[i]; }
    }
    const x = new Array(n).fill(0);
    for (let i = n - 1; i >= 0; i--) { let s = b[i]; for (let c = i + 1; c < n; c++) s -= A[i][c] * x[c]; x[i] = s / A[i][i]; }
    return x;
  }
  // homography from PDF points (template) to image pixels, least squares with Hartley normalisation
  function homography(pairs) {
    const n = pairs.length; if (n < 4) return null;
    let sx = 0, sy = 0, ux = 0, uy = 0;
    pairs.forEach(([a, b]) => { sx += a[0]; sy += a[1]; ux += b[0]; uy += b[1]; });
    sx /= n; sy /= n; ux /= n; uy /= n;
    let ds = 0, du = 0; pairs.forEach(([a, b]) => { ds += Math.hypot(a[0] - sx, a[1] - sy); du += Math.hypot(b[0] - ux, b[1] - uy); });
    ds = ds / n / Math.SQRT2 || 1; du = du / n / Math.SQRT2 || 1;
    const AtA = Array.from({ length: 8 }, () => new Array(8).fill(0)), Atb = new Array(8).fill(0);
    pairs.forEach(([a, b]) => {
      const x = (a[0] - sx) / ds, y = (a[1] - sy) / ds, u = (b[0] - ux) / du, v = (b[1] - uy) / du;
      const r1 = [x, y, 1, 0, 0, 0, -u * x, -u * y], r2 = [0, 0, 0, x, y, 1, -v * x, -v * y];
      for (let i = 0; i < 8; i++) { for (let j = 0; j < 8; j++) AtA[i][j] += r1[i] * r1[j] + r2[i] * r2[j]; Atb[i] += r1[i] * u + r2[i] * v; }
    });
    const h = solve(AtA, Atb); if (!h) return null;
    const Hn = [h[0], h[1], h[2], h[3], h[4], h[5], h[6], h[7], 1];
    // H = Tu^-1 * Hn * Ts
    const Ts = [1 / ds, 0, -sx / ds, 0, 1 / ds, -sy / ds, 0, 0, 1], Tui = [du, 0, ux, 0, du, uy, 0, 0, 1];
    const mul = (A, B) => { const C = new Array(9).fill(0); for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) for (let k = 0; k < 3; k++) C[i * 3 + j] += A[i * 3 + k] * B[k * 3 + j]; return C; };
    return mul(Tui, mul(Hn, Ts));
  }
  const apply = (H, x, y) => { const w = H[6] * x + H[7] * y + H[8]; return [(H[0] * x + H[1] * y + H[2]) / w, (H[3] * x + H[4] * y + H[5]) / w]; };

  // ---------- image helpers ----------
  function rotateGray(g, W, H, deg) { // deg: 90, 180, 270 (clockwise)
    if (deg === 180) { const o = new Uint8ClampedArray(g.length); for (let i = 0, n = g.length; i < n; i++) o[n - 1 - i] = g[i]; return { g: o, W, H }; }
    const o = new Uint8ClampedArray(g.length), W2 = H, H2 = W;
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const nx = deg === 90 ? H - 1 - y : y, ny = deg === 90 ? x : W - 1 - x;
      o[ny * W2 + nx] = g[y * W + x];
    }
    return { g: o, W: W2, H: H2 };
  }
  function paperLevel(g) { // brightness of the blank paper: a high percentile of a sample of pixels
    const hist = new Uint32Array(256); const step = Math.max(1, Math.floor(g.length / 200000));
    let n = 0; for (let i = 0; i < g.length; i += step) { hist[g[i]]++; n++; }
    let acc = 0; for (let v = 0; v < 256; v++) { acc += hist[v]; if (acc >= n * 0.9) return Math.max(v, 60); }
    return 255;
  }
  // black rectangles on the left and right edge of the sheet
  function findMarks(g, W, H, bg) {
    const thr = bg * 0.45, found = [];
    const strips = [[0, Math.floor(W * 0.16)], [Math.floor(W * 0.84), W]];
    for (const [x0, x1] of strips) {
      const w = x1 - x0, seen = new Uint8Array(w * H);
      for (let y = 0; y < H; y++) for (let x = 0; x < w; x++) {
        const i = y * w + x; if (seen[i] || g[y * W + x0 + x] >= thr) continue;
        let minx = x, maxx = x, miny = y, maxy = y, area = 0; const st = [i]; seen[i] = 1;
        while (st.length) {
          const k = st.pop(), cy = (k / w) | 0, cx = k - cy * w; area++;
          if (cx < minx) minx = cx; if (cx > maxx) maxx = cx; if (cy < miny) miny = cy; if (cy > maxy) maxy = cy;
          if (cx > 0 && !seen[k - 1] && g[cy * W + x0 + cx - 1] < thr) { seen[k - 1] = 1; st.push(k - 1); }
          if (cx < w - 1 && !seen[k + 1] && g[cy * W + x0 + cx + 1] < thr) { seen[k + 1] = 1; st.push(k + 1); }
          if (cy > 0 && !seen[k - w] && g[(cy - 1) * W + x0 + cx] < thr) { seen[k - w] = 1; st.push(k - w); }
          if (cy < H - 1 && !seen[k + w] && g[(cy + 1) * W + x0 + cx] < thr) { seen[k + w] = 1; st.push(k + w); }
          if (area > 20000) break;
        }
        const bw = maxx - minx + 1, bh = maxy - miny + 1;
        if (bw / W > 0.011 && bw / W < 0.04 && bh / H > 0.0022 && bh / H < 0.009 && bw / bh > 1.8 && bw / bh < 6 && area / (bw * bh) > 0.6)
          found.push({ x: x0 + minx + bw / 2, y: miny + bh / 2, side: x0 === 0 ? 0 : 1 });
      }
    }
    return found;
  }
  // index each detected mark of one edge into the template list (gaps allowed); returns [{idx, x, y}] with idx relative to the first one
  function lineFilter(list, W) { // marks of one edge lie on a straight line; drop anything else that looks like a mark
    if (list.length < 8) return list;
    const xs = list.map((m) => m.x).sort((a, b) => a - b), med = xs[xs.length >> 1];
    let pts = list.filter((m) => Math.abs(m.x - med) < 0.04 * W);
    for (let it = 0; it < 3 && pts.length >= 8; it++) {
      let sy = 0, sx = 0, syy = 0, sxy = 0; const n = pts.length;
      pts.forEach((m) => { sy += m.y; sx += m.x; syy += m.y * m.y; sxy += m.x * m.y; });
      const den = n * syy - sy * sy, b = den ? (n * sxy - sx * sy) / den : 0, a = (sx - b * sy) / n;
      const next = pts.filter((m) => Math.abs(m.x - (a + b * m.y)) < 0.008 * W);
      if (next.length === pts.length) break; pts = next;
    }
    return pts;
  }
  function indexSeq(list) {
    list.sort((a, b) => a.y - b.y);
    if (list.length < 8) return null;
    const diffs = []; for (let i = 1; i < list.length; i++) diffs.push(list[i].y - list[i - 1].y);
    const sd = diffs.slice().sort((a, b) => a - b); const dy = sd[Math.floor(sd.length * 0.4)];
    if (dy < 4) return null;
    let idx = 0; const out = [{ idx: 0, x: list[0].x, y: list[0].y }];
    for (let i = 1; i < list.length; i++) { idx += Math.max(1, Math.round(diffs[i - 1] / dy)); out.push({ idx, x: list[i].x, y: list[i].y }); }
    return out;
  }
  function rms(H, pairs) { let s = 0; pairs.forEach(([a, b]) => { const p = apply(H, a[0], a[1]); s += (p[0] - b[0]) ** 2 + (p[1] - b[1]) ** 2; }); return Math.sqrt(s / pairs.length); }

  function gray(g, W, H, x, y) { // bilinear
    if (x < 0 || y < 0 || x >= W - 1 || y >= H - 1) return 255;
    const x0 = x | 0, y0 = y | 0, fx = x - x0, fy = y - y0, i = y0 * W + x0;
    return g[i] * (1 - fx) * (1 - fy) + g[i + 1] * fx * (1 - fy) + g[i + W] * (1 - fx) * fy + g[i + W + 1] * fx * fy;
  }
  const RING = Array.from({ length: 12 }, (_, i) => i * Math.PI / 6);
  function ringScore(g, W, H, bg, Hm, pts) { // how well the printed bubble outlines are where the model says they are
    let s = 0, n = 0;
    for (const [px, py] of pts) {
      const c = apply(Hm, px, py), e = apply(Hm, px + R, py), sc = Math.hypot(e[0] - c[0], e[1] - c[1]);
      let ring = 0, out = 0;
      for (const a of RING) {
        let mn = 255; for (let k = -1; k <= 1; k++) { const rr = sc * (1 + 0.14 * k); mn = Math.min(mn, gray(g, W, H, c[0] + rr * Math.cos(a), c[1] + rr * Math.sin(a))); }
        ring += mn; out += gray(g, W, H, c[0] + sc * 1.75 * Math.cos(a), c[1] + sc * 1.75 * Math.sin(a));
      }
      s += (out - ring) / 12 / bg; n++;
    }
    return n ? s / n : 0;
  }
  const DISC = (() => { const p = [[0, 0]]; for (const [rad, k] of [[0.25, 6], [0.5, 10], [0.68, 14]]) for (let i = 0; i < k; i++) p.push([rad * Math.cos(2 * Math.PI * i / k), rad * Math.sin(2 * Math.PI * i / k)]); return p; })();
  function darkness(g, W, H, bg, Hm, px, py) {
    const c = apply(Hm, px, py), e = apply(Hm, px + R, py), sc = Math.hypot(e[0] - c[0], e[1] - c[1]);
    let s = 0; for (const [dx, dy] of DISC) s += gray(g, W, H, c[0] + dx * sc, c[1] + dy * sc);
    return Math.max(0, Math.min(1, 1 - s / DISC.length / bg));
  }

  // ---------- reading one page ----------
  function candidatesFor(g, W, H, bg) {
    const marks = findMarks(g, W, H, bg);
    const L = indexSeq(lineFilter(marks.filter((m) => m.side === 0), W)), Rr = indexSeq(lineFilter(marks.filter((m) => m.side === 1), W));
    if (!L || !Rr) return [];
    const spanL = L[L.length - 1].idx + 1, spanR = Rr[Rr.length - 1].idx + 1, out = [];
    for (let kl = 0; kl + spanL <= ML[1].length; kl++) for (let kr = 0; kr + spanR <= MR[1].length; kr++) {
      if (spanL < ML[1].length - 3 && false) continue;
      const pairs = [];
      L.forEach((m) => pairs.push([[ML[0], ML[1][kl + m.idx]], [m.x, m.y]]));
      Rr.forEach((m) => pairs.push([[MR[0], MR[1][kr + m.idx]], [m.x, m.y]]));
      const Hm = homography(pairs); if (!Hm) continue;
      const e = rms(Hm, pairs); if (e > W * 0.006) continue;
      out.push({ Hm, err: e, nL: L.length, nR: Rr.length });
    }
    return out;
  }
  function samplePoints(tpl) { const pts = []; tpl.pages.forEach((pg) => { for (let i = 0; i < pg.length; i += 3) pts.push([pg[i][1] + DX, pg[i][2]]); }); return pts; }
  const ROLLPTS = (() => { const p = []; G.rollx.forEach((x) => G.rolly.forEach((y, i) => { if (i % 3 === 0) p.push([x, y]); })); return p; })();

  function readGray(g0, W0, H0, sheetKey, pageIdx) {
    const tpl = SHEETS[sheetKey], page = tpl.pages[pageIdx]; if (!page) return { ok: false, error: 'This sheet type has no page ' + (pageIdx + 1) };
    const orients = W0 > H0 ? [0, 90, 270, 180] : [0, 180];
    let best = null;
    const refPts = pageIdx === 0 ? ROLLPTS.concat(page.filter((_, i) => i % 3 === 0).map((q) => [q[1] + DX * (1 + (q[0] % 3)), q[2]])) : page.filter((_, i) => i % 3 === 0).map((q) => [q[1] + DX * (1 + (q[0] % 3)), q[2]]);
    for (const o of orients) {
      let g = g0, W = W0, H = H0; if (o) { const r = rotateGray(g0, W0, H0, o); g = r.g; W = r.W; H = r.H; }
      const bg = paperLevel(g);
      for (const c of candidatesFor(g, W, H, bg)) {
        const sc = ringScore(g, W, H, bg, c.Hm, refPts);
        if (!best || sc > best.sc) best = { sc, o, g, W, H, bg, Hm: c.Hm, err: c.err };
      }
      if (best && best.sc > 0.12) break;
    }
    if (!best) return { ok: false, error: 'Could not find the black marks on the edges of the sheet. Scan the whole sheet, keep it flat, and keep all four edges inside the picture.' };
    if (best.sc < 0.04) return { ok: false, error: 'This page does not look like the selected sheet type.', score: best.sc, orient: best.o };
    const { g, W, H, bg, Hm } = best;
    // darkness of every bubble
    const qs = page.map(([q, xa, y]) => ({ q, d: [0, 1, 2, 3].map((k) => darkness(g, W, H, bg, Hm, xa + DX * k, y)) }));
    const all = []; qs.forEach((r) => r.d.forEach((v) => all.push(v))); all.sort((a, b) => a - b);
    const base = all[Math.floor(all.length * 0.5)];
    const read = (d) => {
      const s = d.map((v) => v - base), idx = [0, 1, 2, 3].sort((a, b) => s[b] - s[a]), s1 = s[idx[0]], s2 = s[idx[1]];
      if (s1 < 0.13) return { ans: null, conf: s1, faint: s1 >= 0.07 };
      if (s2 > 0.12 && s2 > s1 * 0.6) return { ans: '*', conf: s1 }; // more than one bubble filled
      return { ans: 'ABCD'[idx[0]], conf: s1, weak: s1 < 0.24 };
    };
    const res = {}; qs.forEach((r) => { res[r.q] = read(r.d); res[r.q].d = r.d.map((v) => Math.round((v - base) * 100) / 100); });
    let roll = null;
    if (pageIdx === 0) {
      roll = { digits: [], weak: false, bad: false };
      G.rollx.forEach((x) => {
        const d = G.rolly.map((y) => darkness(g, W, H, bg, Hm, x, y) - base), idx = d.map((v, i) => i).sort((a, b) => d[b] - d[a]);
        if (d[idx[0]] < 0.13 || (d[idx[1]] > 0.12 && d[idx[1]] > d[idx[0]] * 0.6)) { roll.digits.push('?'); roll.bad = true; } else { roll.digits.push(String(idx[0])); if (d[idx[0]] < 0.24) roll.weak = true; }
      });
      roll.text = roll.digits.join('');
    }
    return { ok: true, res, roll, base, orient: best.o, score: best.sc, g, W, H, Hm };
  }

  // ---------- from a canvas / a PDF ----------
  function canvasGray(cv) {
    const ctx = cv.getContext('2d', { willReadFrequently: true }), W = cv.width, H = cv.height, d = ctx.getImageData(0, 0, W, H).data, g = new Uint8ClampedArray(W * H);
    for (let i = 0, j = 0; j < g.length; i += 4, j++) g[j] = (d[i] * 77 + d[i + 1] * 150 + d[i + 2] * 29) >> 8;
    return { g, W, H };
  }
  function thumbOf(read) { // a small picture of the page, with the model, to show the result over it later
    const { g, W, H } = read, tw = 760, k = tw / W, th = Math.round(H * k), cv = document.createElement('canvas'); cv.width = tw; cv.height = th;
    const ctx = cv.getContext('2d'), im = ctx.createImageData(tw, th);
    for (let y = 0; y < th; y++) for (let x = 0; x < tw; x++) { const v = gray(g, W, H, x / k, y / k); const i = (y * tw + x) * 4; im.data[i] = im.data[i + 1] = im.data[i + 2] = v; im.data[i + 3] = 255; }
    ctx.putImageData(im, 0, 0);
    const S = [k, 0, 0, 0, k, 0, 0, 0, 1], mul = (A, B) => { const C = new Array(9).fill(0); for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) for (let q = 0; q < 3; q++) C[i * 3 + j] += A[i * 3 + q] * B[q * 3 + j]; return C; };
    return { url: cv.toDataURL('image/jpeg', 0.6), w: tw, h: th, H: mul(S, read.Hm) };
  }
  async function readPdf(lib, buf, sheetKey, onProgress, opts) {
    opts = opts || {};
    const doc = await lib.getDocument({ data: new Uint8Array(buf) }).promise, total = doc.numPages, per = SHEETS[sheetKey].pages.length, pages = [];
    for (let n = 1; n <= total; n++) {
      if (onProgress) onProgress(n, total);
      const pg = await doc.getPage(n), v0 = pg.getViewport({ scale: 1 }), scale = Math.min(2.6, Math.max(1.2, 1500 / Math.max(v0.width, v0.height) * 1.0));
      const vp = pg.getViewport({ scale }), cv = document.createElement('canvas'); cv.width = Math.round(vp.width); cv.height = Math.round(vp.height);
      const ctx = cv.getContext('2d', { willReadFrequently: true }); ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, cv.width, cv.height);
      await pg.render({ canvasContext: ctx, viewport: vp }).promise;
      const gi = canvasGray(cv), pageIdx = (n - 1) % per;
      let r; try { r = readGray(gi.g, gi.W, gi.H, sheetKey, pageIdx); } catch (e) { r = { ok: false, error: String(e && e.message || e) }; }
      if (r.ok && !opts.noThumb) r.thumb = thumbOf(r);
      delete r.g; delete r.Hm; pages.push({ n, pageIdx, ...r });
      cv.width = cv.height = 0;
      await new Promise((res) => setTimeout(res, 0));
    }
    return { total, per, pages };
  }

  // ---------- the answer key and the score ----------
  // accepts "ABCD...", "1-A 2-C ...", "1.A, 2.C", lines like "12 B"; a star (*) or X = the question is dropped, everybody gets the marks
  function parseKey(text, n) {
    const t = String(text || '').toUpperCase().replace(/[\u0966-\u096F]/g, (c) => String(c.charCodeAt(0) - 0x966));
    const key = {}; let m, found = 0;
    const re = /(\d{1,3})\s*[-.:)=,\s]*\s*([ABCD*X])(?![A-Z])/g;
    const numbered = [];
    while ((m = re.exec(t))) numbered.push([+m[1], m[2]]);
    if (numbered.length >= Math.max(3, n * 0.5)) { numbered.forEach(([q, a]) => { if (q >= 1 && q <= n) { key[q] = a === 'X' ? '*' : a; found++; } }); }
    else { const letters = t.replace(/[^ABCDX*]/g, ''); for (let i = 0; i < letters.length && i < n; i++) { key[i + 1] = letters[i] === 'X' ? '*' : letters[i]; found++; } }
    const missing = []; for (let q = 1; q <= n; q++) if (!key[q]) missing.push(q);
    return { key, missing, found };
  }
  function nQuestions(sheetKey) { let n = 0; SHEETS[sheetKey].pages.forEach((p) => { n += p.length; }); return n; }
  // pagesRes = the page results of one student; secs = [{name,from,to,right,wrong}]
  function scoreStudent(pagesRes, key, secs, nq) {
    const all = {}; let weak = 0, multi = 0, blank = 0, faint = 0, bad = null;
    pagesRes.forEach((p) => { if (!p.ok) { bad = p.error; return; } Object.keys(p.res).forEach((q) => { all[q] = p.res[q]; }); });
    const per = secs.map((s) => ({ name: s.name, marks: 0, max: 0, right: 0, wrong: 0, blank: 0 })); let total = 0, max = 0;
    for (let q = 1; q <= nq; q++) {
      if (!key[q]) continue;
      const si = secs.findIndex((s) => q >= s.from && q <= s.to); if (si < 0) continue; const s = secs[si], r = all[q];
      per[si].max += s.right; max += s.right;
      if (key[q] === '*') { per[si].marks += s.right; total += s.right; per[si].right++; continue; }
      if (!r || r.ans === null) { per[si].blank++; blank++; if (r && r.faint) faint++; continue; }
      if (r.ans === '*') { per[si].wrong++; multi++; per[si].marks -= s.wrong; total -= s.wrong; continue; }
      if (r.weak) weak++;
      if (r.ans === key[q]) { per[si].marks += s.right; total += s.right; per[si].right++; } else { per[si].marks -= s.wrong; total -= s.wrong; per[si].wrong++; }
    }
    per.forEach((x) => { x.marks = Math.round(x.marks * 100) / 100; });
    return { total: Math.round(total * 100) / 100, max, per, weak, multi, blank, faint, bad };
  }
  // draw the result over the picture of a page: green = right, red = wrong, orange = more than one bubble, blue ring = the right answer that the student missed
  function overlay(cv, thumb, sheetKey, pageIdx, res, key, done) {
    const img = new Image();
    img.onload = () => {
      cv.width = thumb.w; cv.height = thumb.h; const ctx = cv.getContext('2d'); ctx.drawImage(img, 0, 0);
      const page = SHEETS[sheetKey].pages[pageIdx]; ctx.lineWidth = 2;
      page.forEach(([q, xa, y]) => {
        const r = res && res[q]; if (!r) return;
        const circle = (k, col, f) => { const c = apply(thumb.H, xa + DX * k, y), e = apply(thumb.H, xa + DX * k + R, y), rr = Math.hypot(e[0] - c[0], e[1] - c[1]) * f; ctx.strokeStyle = col; ctx.beginPath(); ctx.arc(c[0], c[1], rr, 0, 7); ctx.stroke(); };
        const kq = key[q], ki = 'ABCD'.indexOf(kq);
        if (kq === '*') return;
        if (r.ans === '*') { [0, 1, 2, 3].forEach((k) => { if (r.d && r.d[k] > 0.12) circle(k, '#f59e0b', 1.3); }); if (ki >= 0) circle(ki, '#2563eb', 1.55); }
        else if (r.ans === null) { if (ki >= 0) circle(ki, '#2563eb', 1.55); }
        else if (r.ans === kq) circle('ABCD'.indexOf(r.ans), '#16a34a', 1.3);
        else { circle('ABCD'.indexOf(r.ans), '#dc2626', 1.3); if (ki >= 0) circle(ki, '#2563eb', 1.55); }
      });
      if (done) done();
    };
    img.src = thumb.url;
  }

  window.SKOMR = { SHEETS, readPdf, readGray, parseKey, scoreStudent, nQuestions, overlay, G, _t: { homography, apply, findMarks, paperLevel, rotateGray } };
})();
