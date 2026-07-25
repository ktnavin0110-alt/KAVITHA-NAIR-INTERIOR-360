var APP_DATA = {
  "scenes": [
    {
      "id": "0-formal-living",
      "name": "FORMAL LIVING",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 1.1730642988037765,
          "pitch": -0.04592285405076879,
          "rotation": 0,
          "target": "1-foyer--pooja"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "1-foyer--pooja",
      "name": "FOYER & POOJA",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0.019590430379523127,
        "pitch": 0.016869361350712708,
        "fov": 1.3563401604162861
      },
      "linkHotspots": [
        {
          "yaw": -1.6728047013246758,
          "pitch": 0.06935952268798395,
          "rotation": 0,
          "target": "0-formal-living"
        },
        {
          "yaw": 1.6684750903225112,
          "pitch": 0.1640267308601171,
          "rotation": 0,
          "target": "2-dining"
        },
        {
          "yaw": -1.160142370380159,
          "pitch": 0.13475750610074755,
          "rotation": 0,
          "target": "14-gf-bedroom-1"
        },
        {
          "yaw": 1.2202566270264263,
          "pitch": 0.11644342286941622,
          "rotation": 4.71238898038469,
          "target": "4-gf-bedroom-2-entry"
        },
        {
          "yaw": -2.3007709415388007,
          "pitch": 0.32753145330902633,
          "rotation": 5.497787143782138,
          "target": "7-upper-living-view-1"
        }
      ],
      "infoHotspots": [
        {
          "yaw": 0.9016441459088256,
          "pitch": 0.21741951235066104,
          "title": "WASH",
          "text": "<br>"
        },
        {
          "yaw": 0.019590430379523127,
          "pitch": 0.017350842308314185,
          "title": "POOJA",
          "text": "<br>"
        }
      ]
    },
    {
      "id": "2-dining",
      "name": "DINING",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 0.05884548170738313,
          "pitch": 0.07045691418162647,
          "rotation": 0,
          "target": "1-foyer--pooja"
        },
        {
          "yaw": 1.7873659011054412,
          "pitch": -0.11194320922079193,
          "rotation": 0,
          "target": "4-gf-bedroom-2-entry"
        },
        {
          "yaw": -0.9209607615443147,
          "pitch": 0.01478600567752153,
          "rotation": 0,
          "target": "5-kitchen"
        },
        {
          "yaw": 0.21742820816818131,
          "pitch": -0.004450485353739708,
          "rotation": 0,
          "target": "14-gf-bedroom-1"
        }
      ],
      "infoHotspots": [
        {
          "yaw": 0.9605758628680636,
          "pitch": -0.051404286367274565,
          "title": "TOILET",
          "text": "<br>"
        }
      ]
    },
    {
      "id": "3-gf-bedroom-2",
      "name": "GF BEDROOM 2",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0.04096180897537849,
        "pitch": 0.002478691758327045,
        "fov": 1.3563401604162861
      },
      "linkHotspots": [
        {
          "yaw": 1.1778956277935002,
          "pitch": 0.12432965361820791,
          "rotation": 0,
          "target": "4-gf-bedroom-2-entry"
        },
        {
          "yaw": 1.074434787609448,
          "pitch": 0.009052404727997398,
          "rotation": 4.71238898038469,
          "target": "2-dining"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "4-gf-bedroom-2-entry",
      "name": "GF BEDROOM 2 ENTRY",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -0.02829577543481321,
          "pitch": 0.059284431691779105,
          "rotation": 0,
          "target": "3-gf-bedroom-2"
        },
        {
          "yaw": 2.7885512098111507,
          "pitch": 0.09448006834546163,
          "rotation": 0,
          "target": "2-dining"
        }
      ],
      "infoHotspots": [
        {
          "yaw": -2.2165530558713833,
          "pitch": 0.5054936907087075,
          "title": "TOILET",
          "text": "<br>"
        }
      ]
    },
    {
      "id": "5-kitchen",
      "name": "KITCHEN",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0.010425397483579957,
        "pitch": 0.010357381256746123,
        "fov": 0.6655600669614975
      },
      "linkHotspots": [
        {
          "yaw": -1.3822646651476518,
          "pitch": 0.09605824924599204,
          "rotation": 0,
          "target": "6-workarea"
        },
        {
          "yaw": 1.5558074379753908,
          "pitch": 0.3176783636968139,
          "rotation": 7.853981633974483,
          "target": "2-dining"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "6-workarea",
      "name": "WORKAREA",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 1.7154322556836954,
          "pitch": 0.41801999213653573,
          "rotation": 0,
          "target": "5-kitchen"
        }
      ],
      "infoHotspots": [
        {
          "yaw": -1.1172438862447986,
          "pitch": 0.40597862998028944,
          "title": "EXIT",
          "text": "<br>"
        }
      ]
    },
    {
      "id": "7-upper-living-view-1",
      "name": "UPPER LIVING VIEW 1",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -2.146191432193401,
          "pitch": 0.1450400441404902,
          "rotation": 4.71238898038469,
          "target": "11-ff-bedroom-1-entry"
        },
        {
          "yaw": -0.05253374322266602,
          "pitch": 0.00828519055799859,
          "rotation": 0,
          "target": "8-upperliving-view-2"
        },
        {
          "yaw": 1.4579758100989535,
          "pitch": 0.17077364772524106,
          "rotation": 3.9269908169872414,
          "target": "1-foyer--pooja"
        }
      ],
      "infoHotspots": [
        {
          "yaw": 1.3665184637928842,
          "pitch": 0.462151114805355,
          "title": "TOWARDS STAIS ROOM",
          "text": "<br>"
        }
      ]
    },
    {
      "id": "8-upperliving-view-2",
      "name": "UPPERLIVING VIEW 2",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -1.679332095979845,
          "pitch": 0.02971112800474529,
          "rotation": 0,
          "target": "9-upper-kitchen"
        },
        {
          "yaw": 2.0803103054920022,
          "pitch": 0.1441453851243999,
          "rotation": 1.5707963267948966,
          "target": "12-ff-bedroom-2"
        },
        {
          "yaw": -0.09850369920260071,
          "pitch": 0.09775700314122204,
          "rotation": 0,
          "target": "7-upper-living-view-1"
        },
        {
          "yaw": 0.22561114595369247,
          "pitch": 0.047159934283683924,
          "rotation": 0,
          "target": "11-ff-bedroom-1-entry"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "9-upper-kitchen",
      "name": "UPPER KITCHEN",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 2.9892201212042426,
          "pitch": 0.09187325007393454,
          "rotation": 0,
          "target": "8-upperliving-view-2"
        }
      ],
      "infoHotspots": [
        {
          "yaw": -1.373346594582797,
          "pitch": -0.0006598144687721685,
          "title": "OPEN TERRACE",
          "text": "<br>"
        }
      ]
    },
    {
      "id": "10-ff-bedroom-1",
      "name": "FF BEDROOM 1",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0.017809482163229973,
        "pitch": 0.0026495749954289494,
        "fov": 1.3563401604162861
      },
      "linkHotspots": [
        {
          "yaw": 1.1278878810707553,
          "pitch": 0.09167966027878904,
          "rotation": 0,
          "target": "11-ff-bedroom-1-entry"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "11-ff-bedroom-1-entry",
      "name": "FF BEDROOM 1 ENTRY",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0.2012471484442635,
        "pitch": 0.0024786917583199397,
        "fov": 1.3563401604162861
      },
      "linkHotspots": [
        {
          "yaw": -0.055272051012753565,
          "pitch": 0.11469080159263001,
          "rotation": 0,
          "target": "10-ff-bedroom-1"
        },
        {
          "yaw": 2.7976952122669108,
          "pitch": 0.11109535881727517,
          "rotation": 0,
          "target": "7-upper-living-view-1"
        }
      ],
      "infoHotspots": [
        {
          "yaw": -1.8704008414906994,
          "pitch": -0.2500520265576611,
          "title": "TOILET",
          "text": "<br>"
        }
      ]
    },
    {
      "id": "12-ff-bedroom-2",
      "name": "FF BEDROOM 2",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0.02849517146110614,
        "pitch": -0.009914767033318839,
        "fov": 1.3563401604162861
      },
      "linkHotspots": [
        {
          "yaw": -1.582359834748475,
          "pitch": 0.12986226823386993,
          "rotation": 0,
          "target": "13-ff-bedroom-2-dressing"
        },
        {
          "yaw": -0.9955287013767222,
          "pitch": 0.19275330887703213,
          "rotation": 0,
          "target": "8-upperliving-view-2"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "13-ff-bedroom-2-dressing",
      "name": "FF BEDROOM 2 DRESSING",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0.19679096534812146,
        "pitch": 0.009274047095281901,
        "fov": 1.3563401604162861
      },
      "linkHotspots": [
        {
          "yaw": -0.14045770566323057,
          "pitch": 0.036542921519517435,
          "rotation": 0,
          "target": "12-ff-bedroom-2"
        }
      ],
      "infoHotspots": [
        {
          "yaw": 1.508316865998351,
          "pitch": 0.18368193631721041,
          "title": "TOILET",
          "text": "<br>"
        }
      ]
    },
    {
      "id": "14-gf-bedroom-1",
      "name": "GF BEDROOM 1",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -1.347246682999268,
          "pitch": 0.23224133721001117,
          "rotation": 0,
          "target": "15-gf-bedroom-1-dressing"
        },
        {
          "yaw": -0.788565777774787,
          "pitch": 0.1859325587710643,
          "rotation": 0,
          "target": "1-foyer--pooja"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "15-gf-bedroom-1-dressing",
      "name": "GF BEDROOM 1 DRESSING",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -0.02948714882962733,
          "pitch": 0.07123526656342705,
          "rotation": 0,
          "target": "14-gf-bedroom-1"
        }
      ],
      "infoHotspots": []
    }
  ],
  "name": "KAVITHA NAIR INTERIOR 360",
  "settings": {
    "mouseViewMode": "drag",
    "autorotateEnabled": true,
    "fullscreenButton": false,
    "viewControlButtons": false
  }
};
