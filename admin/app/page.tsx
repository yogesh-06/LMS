"use client";

import { useState } from "react";
import Heading from "./utils/Heading";
import Header from "./component/Header";
import Hero from "./component/Hero";
import HomeSections from "./component/HomeSections";
import Footer from "./component/Footer";

const Page = () => {
  const activeItem = 0;
  const [open, setOpen] = useState(false);
  const [route, setRoute] = useState("login");

  return (
    <div className="flex min-h-screen flex-col">
      <Heading
        title="ELearning"
        description="ELearning is a platform that provides online courses and educational resources for learners of all ages."
        keywords="Programming, Web Development, Data Science, Machine Learning, Artificial Intelligence, Cloud Computing, Cybersecurity, Mobile App Development, Game Development, UI/UX Design, Digital Marketing, Business Analytics, Project Management"
      />
      <Header
        open={open}
        setOpen={setOpen}
        activeItem={activeItem}
        setRoute={setRoute}
        route={route}
      />
      <main className="flex-1">
        <Hero />
        <HomeSections />
      </main>
      <Footer />
    </div>
  );
};

export default Page;
