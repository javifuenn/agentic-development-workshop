module.exports = mongoose => {
  const phaseSchema = mongoose.Schema(
    {
      title: { type: String, required: true },
      order: { type: Number, default: 0 },
      videoUrl: { type: String, required: true }
    },
    { _id: true }
  );

  var schema = mongoose.Schema(
    {
      title: { type: String, required: true },
      description: String,
      phases: [phaseSchema]
    },
    { timestamps: true }
  );

  schema.method("toJSON", function() {
    const { __v, _id, ...object } = this.toObject();
    object.id = _id;
    return object;
  });

  const Course = mongoose.model("course", schema);
  return Course;
};
