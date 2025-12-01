import React from "react";
import { motion } from "framer-motion";

const Board = () => {

  const chairman = {
    name: "Mr. Chairman Name",
    position: "Chairman",
    company: "Urban Space Group",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ-Ulk718hITBhhXfUoIjKhshumwu1V_B8okGnQM6jRL59-I_B9kQjA3JbYKjgRbMEKhGo&usqp=CAU",
  };

  const boardData = [
    {
      name: "Mr. XYZ",
      position: "Executive Director",
      company: "Shapoorji Pallonji & Co. Pvt. Ltd.",
      img: "https://plus.unsplash.com/premium_photo-1678197937465-bdbc4ed95815?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8cGVyc29ufGVufDB8fDB8fHww",
    },
    {
      name: "Mr. Firoze Bhathena",
      position: "Executive Director",
      company: "Shapoorji Pallonji & Co. Pvt. Ltd.",
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRXJnddfIiYsnX4Oj2xVKxOrsFXj5rEmo4ZoW4YER6mNB3nIRAJ_3RzfEYUa0LXH2QQXlM&usqp=CAU",
    },
    {
      name: "Mr. ABC",
      position: "Director",
      img: "https://www.wilsoncenter.org/sites/default/files/media/images/person/james-person-1.jpg",
    },
    {
      name: "Mr. PQR",
      position: "Director",
      img: "https://t4.ftcdn.net/jpg/03/83/25/83/360_F_383258331_D8imaEMl8Q3lf7EKU2Pi78Cn0R7KkW9o.jpg",
    },
    {
      name: "Mrs. DEF",
      position: "Director",
      img: "https://cdn2.psychologytoday.com/assets/styles/manual_crop_4_3_1200x900/public/field_blog_entry_images/2018-09/shutterstock_648907024.jpg?itok=eaVcXTz5",
    },
  ];

  return (
    <div className="max-w-[1400px] mx-auto px-6 mt-[120px] pb-20">
      
      {/* LEFT HEADING */}
      <h2 className="text-[32px] font-semibold text-gray-800 mb-10">
        Board of Directors
      </h2>

      {/* CHAIRMAN */}
      <div className="text-center mb-20">
        <h3 className="text-[22px] font-semibold text-gray-700 mb-4">
          Chairman
        </h3>

        <motion.div
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.3 }}
          className="relative mx-auto w-[350px] h-[300px] rounded-xl overflow-hidden shadow-lg cursor-pointer"
        >
          {/* Image */}
          <img
            src={chairman.img}
            className="w-full h-full object-cover"
            alt="Chairman"
          />

          {/* Hover Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            whileHover={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
            className="absolute inset-0 bg-black bg-opacity-60 flex flex-col items-center justify-center text-white px-4 text-center"
          >
            <h4 className="text-[18px] font-semibold">{chairman.name}</h4>
            <p className="text-[14px] mt-1">{chairman.position}</p>
            <p className="text-[12px] mt-1 opacity-80">{chairman.company}</p>
          </motion.div>
        </motion.div>
      </div>

      {/* BOARD MEMBERS GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-7 place-items-center">
        {boardData.map((member, index) => (
          <motion.div
            key={index}
            className="relative w-[350px] h-[300px] rounded-xl overflow-hidden shadow-lg bg-white cursor-pointer"
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.3 }}
          >
            {/* Member Image */}
            <img
              src={member.img}
              alt={member.name}
              className="w-full h-full object-cover"
            />

            {/* Hover Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              whileHover={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
              className="absolute inset-0 bg-black bg-opacity-60 flex flex-col items-center justify-center text-white px-4 text-center"
            >
              <h4 className="text-[18px] font-semibold">{member.name}</h4>
              <p className="text-[14px] mt-1">{member.position}</p>
              {member.company && (
                <p className="text-[12px] mt-1 opacity-80">{member.company}</p>
              )}
            </motion.div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Board;
