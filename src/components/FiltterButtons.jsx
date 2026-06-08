function FilterButtons({
    selectedLevel,
    setSelectedLevel,
  }) {
    return (
      <div className="filters">
  
        <button
          onClick={() =>
            setSelectedLevel("All")
          }
        >
          All
        </button>
  
        <button
          onClick={() =>
            setSelectedLevel(
              "Beginner"
            )
          }
        >
          Beginner
        </button>
  
        <button
          onClick={() =>
            setSelectedLevel(
              "Intermediate"
            )
          }
        >
          Intermediate
        </button>
  
      </div>
    );
  }
  
  export default FilterButtons;