import Image from "next/image";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { config } from "@fortawesome/fontawesome-svg-core";
import "@fortawesome/fontawesome-svg-core/styles.css";
import { createClient } from "../lib/supabase/server";
import { redirect } from "next/navigation";
import { Montserrat, Inter } from "next/font/google";

import {
  faBrain,
  faArrowTrendUp,
  faSchool,
  faSeedling,
} from "@fortawesome/free-solid-svg-icons";
config.autoAddCss = false;
const montserrat = Montserrat({
  subsets: ["latin"],
});
const inter = Inter({
  subsets: ["latin"],
});

// export default async function Dashboard() {
//   const supabase = await createClient();
//   const {
//     data: { user },
//   } = await supabase.auth.getUser();
//   if (!user) {
//     redirect("/login");
//   }
//   return (
//     <div>
//       <h1>Dashboard</h1>
//       <p>Welcome {user.email}</p>
//     </div>
//   );
// }

export default async function Home() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (user) {
    redirect("/dashboard");
  }
  return (
    <>
      <div className="flex flex-row p-10 justify-between">
        <h4>
          Master your craft
          <FontAwesomeIcon icon={faBrain} />
        </h4>
        <div className="flex flex-row ">
          <h4 className="ml-4">
            <FontAwesomeIcon className="px-1" icon={faArrowTrendUp} />
            Work
          </h4>
          <h4 className="ml-4">
            <FontAwesomeIcon className="px-1" icon={faSchool} />
            School
          </h4>
          <h4 className="ml-4">
            <FontAwesomeIcon className="px-1" icon={faSeedling} />
            Life
          </h4>
        </div>
      </div>
      <div className="p-10">
        <h1 className={`text-6xl font-bold ${montserrat.className}`}>
          Skill Learning Tracker
        </h1>
        <div className="flex gap-2 font-mono">
          <Image
            src="/tracker.jpeg"
            alt="Skills tracker preview"
            width={800}
            height={600}
          />
          <div className="mt-5">
            <h4 className={`${montserrat.className} mb-6`}>
              About this project
            </h4>
            <p className={`${inter.className} font-light`}>
              Lorem ipsum dlor sit amet, consectetur adipisicing elit. Quaerat,
              numquam, culpa exercitationem doloribus, consectetur reiciendis ab
              eligendi animi id consequatur voluptatum eveniet sunt dolores
              earum eius vero illum error! Dolorum, minima repellat dolorem
              eveniet expedita doloremque aliquid, eos non ex tempore officia
              eum consequatur nemo harum animi molestiae error et perferendis
              exercitationem nisi quis reprehenderit. Quis repudiandae
              voluptatibus, necessitatibus mollitia saepe, voluptas illum velit
              magnam pariatur blanditiis, ut modi et? Ullam sequi ipsum
              voluptatem corrupti nulla pariatur suscipit ipsa minima assumenda
              amet necessitatibus at similique a autem dignissimos cum eaque sed
              dicta temporibus, repellendus nam labore veniam atque? Sint
              delectus corrupti magni, illum, et quae ut pariatur atque sapiente
              Lorem ipsum dolor sit amet consectetur, adipisicing elit. Corrupti
              aperiam ut, praesentium, neque corporis debitis ea, quaerat nemo
              nihil quae dolorum beatae adipisci illum blanditiis rerum
              perferendis sunt libero reiciendis tempore laboriosam inventore
              consectetur eius fugit recusandae. Officiis a ut voluptas sit vel
              alias aperiam, quae laboriosam distinctio deleniti quis rerum id
              quos fugit iste maiores. Neque reprehenderit velit debitis
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
